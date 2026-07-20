import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Download,
  TrendingUp,
  TrendingDown,
  Minus,
  FileText,
  Eye,
  Pencil,
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { cn } from '@/lib/utils';
import { useInvestmentMemos, useInvestmentMemo } from '@/hooks/useData';
import { formatCurrency, formatPercent, formatDate, getChangeColor } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import type { InvestmentRecommendation } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

const RECO_CONFIG: Record<InvestmentRecommendation, { icon: typeof TrendingUp; color: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  Buy: { icon: TrendingUp, color: 'text-success', variant: 'default' },
  Accumulate: { icon: TrendingUp, color: 'text-success', variant: 'default' },
  Hold: { icon: Minus, color: 'text-muted-foreground', variant: 'secondary' },
  Reduce: { icon: TrendingDown, color: 'text-orange-500', variant: 'destructive' },
  Sell: { icon: TrendingDown, color: 'text-destructive', variant: 'destructive' },
};

const STATUS_VARIANT: Record<string, 'default' | 'secondary' | 'outline'> = {
  draft: 'outline',
  review: 'secondary',
  published: 'default',
};

export default function MemoPage() {
  const { toast } = useToast();
  const { data: memos, isLoading } = useInvestmentMemos();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [content, setContent] = useState('');

  const { data: selectedMemo } = useInvestmentMemo(selectedId ?? '');

  const filtered = (memos ?? []).filter(
    (m) =>
      !search ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.company.toLowerCase().includes(search.toLowerCase()) ||
      m.ticker.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const memo = memos?.find((m) => m.id === id);
    if (memo) setContent(memo.content);
  };

  const handleBack = () => {
    setSelectedId(null);
    setEditMode(false);
  };

  const handleExport = () => {
    toast({ title: 'Memo exported', description: 'The investment memo has been exported as Markdown.' });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-48" />
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  if (selectedMemo) {
    const config = RECO_CONFIG[selectedMemo.recommendation];
    const RecoIcon = config.icon;
    return (
      <div className="flex flex-col gap-6">
        <Button variant="ghost" onClick={handleBack} className="w-fit">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Memos
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">{selectedMemo.title}</h2>
              <Badge variant={STATUS_VARIANT[selectedMemo.status]}>{selectedMemo.status}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {selectedMemo.company} ({selectedMemo.ticker}) · By {selectedMemo.author} · Updated {formatDate(selectedMemo.updatedAt)}
            </p>
          </div>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Recommendation</p>
              <div className="mt-1 flex items-center gap-2">
                <RecoIcon className={cn('h-5 w-5', config.color)} />
                <span className="text-lg font-bold">{selectedMemo.recommendation}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Rating</p>
              <p className="mt-1 text-lg font-bold">{selectedMemo.rating}/10</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Target Price</p>
              <p className="mt-1 text-lg font-bold">{formatCurrency(selectedMemo.targetPrice)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Upside</p>
              <p className={cn('mt-1 text-lg font-bold', getChangeColor(selectedMemo.upsidePercent))}>
                {formatPercent(selectedMemo.upsidePercent, true)}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Key Points</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {selectedMemo.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Risks</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2">
                {selectedMemo.risks.map((risk, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                    {risk}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Full Memo</CardTitle>
            <div className="flex gap-1">
              <Button
                variant={!editMode ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setEditMode(false)}
              >
                <Eye className="mr-1 h-4 w-4" />
                Preview
              </Button>
              <Button
                variant={editMode ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setEditMode(true)}
              >
                <Pencil className="mr-1 h-4 w-4" />
                Edit
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {editMode ? (
              <Editor
                height="400px"
                language="markdown"
                value={content}
                onChange={(value) => setContent(value ?? '')}
                theme="vs-dark"
                options={{ minimap: { enabled: false }, fontSize: 13, wordWrap: 'on' }}
              />
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm">{content}</pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Investment Memos</h2>
        <p className="mt-1 text-sm text-muted-foreground">Professional investment research and analysis</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search memos by title, company, or ticker..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <FileText className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No memos found. Try adjusting your search.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((memo, i) => {
            const config = RECO_CONFIG[memo.recommendation];
            const RecoIcon = config.icon;
            return (
              <motion.div
                key={memo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  className="cursor-pointer hover:shadow-lg"
                  onClick={() => handleSelect(memo.id)}
                >
                  <CardContent className="flex flex-col gap-3 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RecoIcon className={cn('h-5 w-5', config.color)} />
                        <Badge variant={config.variant}>{memo.recommendation}</Badge>
                      </div>
                      <Badge variant={STATUS_VARIANT[memo.status]}>{memo.status}</Badge>
                    </div>
                    <div>
                      <p className="text-sm font-bold">{memo.title}</p>
                      <p className="text-xs text-muted-foreground">{memo.company} ({memo.ticker})</p>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{memo.thesis}</p>
                    <div className="grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs">
                      <div>
                        <p className="text-muted-foreground">Target</p>
                        <p className="font-medium">{formatCurrency(memo.targetPrice)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Upside</p>
                        <p className={cn('font-medium', getChangeColor(memo.upsidePercent))}>
                          {formatPercent(memo.upsidePercent, true)}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Rating</p>
                        <p className="font-medium">{memo.rating}/10</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {memo.author} · {formatDate(memo.updatedAt)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
