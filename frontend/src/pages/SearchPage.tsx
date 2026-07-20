import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCompanySearch } from '@/hooks/useData';
import { SECTORS, EXCHANGES } from '@/constants';
import { formatCurrency, formatCompactCurrency, formatNumber, formatPercent, getChangeColor } from '@/utils/format';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sector, setSector] = useState('all');
  const [exchange, setExchange] = useState('all');
  const [sortBy, setSortBy] = useState('marketCap');
  const [sortDir, setSortDir] = useState('desc');

  const { data: results, isLoading } = useCompanySearch(query, {
    sector,
    exchange,
    sortBy,
    sortDir,
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Company Search</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Search and filter companies across all exchanges
        </p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by ticker or company name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button
          variant={showFilters ? 'default' : 'outline'}
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-wrap gap-3"
        >
          <Select value={sector} onValueChange={setSector}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sectors</SelectItem>
              {SECTORS.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={exchange} onValueChange={setExchange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Exchange" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Exchanges</SelectItem>
              {EXCHANGES.map((e) => (
                <SelectItem key={e} value={e}>{e}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="marketCap">Market Cap</SelectItem>
              <SelectItem value="price">Price</SelectItem>
              <SelectItem value="changePercent">Change %</SelectItem>
              <SelectItem value="peRatio">P/E Ratio</SelectItem>
              <SelectItem value="volume">Volume</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
          >
            {sortDir === 'desc' ? '↓ Desc' : '↑ Asc'}
          </Button>
        </motion.div>
      )}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : (results ?? []).length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <Building2 className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No companies found. Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(results ?? []).map((company, i) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                className="cursor-pointer transition-shadow hover:shadow-lg"
                onClick={() => navigate(`/research/${company.ticker}`)}
              >
                <CardContent className="flex flex-col gap-3 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white"
                        style={{ backgroundColor: company.logoColor }}
                      >
                        {company.ticker.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{company.ticker}</p>
                        <p className="text-xs text-muted-foreground">{company.exchange}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{company.sector}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{company.name}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">Price: </span>
                      <span className="font-medium">{formatCurrency(company.price)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Change: </span>
                      <span className={cn('font-medium', getChangeColor(company.changePercent))}>
                        {formatPercent(company.changePercent, true)}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Mkt Cap: </span>
                      <span className="font-medium">{formatCompactCurrency(company.marketCap)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">P/E: </span>
                      <span className="font-medium">{company.peRatio.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Volume: </span>
                      <span className="font-medium">{formatNumber(company.volume, true)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
