import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Eye, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useWatchlist, useAddToWatchlist, useRemoveFromWatchlist, useCompanies } from '@/hooks/useData';
import { formatCurrency, formatCompactCurrency, formatPercent, getChangeColor } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function WatchlistPage() {
  const navigate = useNavigate();
  const { data: watchlist, isLoading } = useWatchlist();
  const { data: companies } = useCompanies();
  const addMutation = useAddToWatchlist();
  const removeMutation = useRemoveFromWatchlist();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('');

  const handleAdd = () => {
    if (!selectedCompany) return;
    const company = companies?.find((c) => c.id === selectedCompany);
    if (!company) return;
    addMutation.mutate({
      id: `wl_${Date.now()}`,
      ticker: company.ticker,
      name: company.name,
      price: company.price,
      changePercent: company.changePercent,
      marketCap: company.marketCap,
      sector: company.sector,
      logoColor: company.logoColor,
      addedAt: new Date().toISOString(),
    });
    toast({ title: 'Added to watchlist', description: `${company.ticker} has been added to your watchlist.` });
    setSelectedCompany('');
    setDialogOpen(false);
  };

  const handleRemove = (id: string, ticker: string) => {
    removeMutation.mutate(id);
    toast({ title: 'Removed from watchlist', description: `${ticker} has been removed from your watchlist.` });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Watchlist</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Track companies you're monitoring
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Company
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add to Watchlist</DialogTitle>
            </DialogHeader>
            <Select value={selectedCompany} onValueChange={setSelectedCompany}>
              <SelectTrigger>
                <SelectValue placeholder="Select a company..." />
              </SelectTrigger>
              <SelectContent>
                {(companies ?? []).map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.ticker} — {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleAdd} disabled={!selectedCompany}>Add</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {(watchlist ?? []).length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <Star className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Your watchlist is empty. Add companies to start tracking them.</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Change %</TableHead>
                  <TableHead className="text-right">Market Cap</TableHead>
                  <TableHead>Sector</TableHead>
                  <TableHead className="text-right">Target / Upside</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence>
                  {(watchlist ?? []).map((item) => {
                    const upside = item.targetPrice
                      ? ((item.targetPrice - item.price) / item.price) * 100
                      : null;
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b"
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback style={{ backgroundColor: item.logoColor }}>
                                {item.ticker.slice(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium">{item.ticker}</p>
                              <p className="text-xs text-muted-foreground">{item.name}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right text-sm font-medium">
                          {formatCurrency(item.price)}
                        </TableCell>
                        <TableCell className={cn('text-right text-sm font-medium', getChangeColor(item.changePercent))}>
                          {formatPercent(item.changePercent, true)}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {formatCompactCurrency(item.marketCap)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.sector}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {item.targetPrice && upside !== null ? (
                            <div className="flex flex-col items-end">
                              <span className="text-sm font-medium">{formatCurrency(item.targetPrice)}</span>
                              <span className={cn('text-xs', getChangeColor(upside))}>
                                {formatPercent(upside, true)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => navigate(`/research/${item.ticker}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive"
                              onClick={() => handleRemove(item.id, item.ticker)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
