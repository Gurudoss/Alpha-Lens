import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Newspaper, Smile, Meh, Frown, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNews } from '@/hooks/useData';
import { formatRelativeTime } from '@/utils/format';
import type { NewsSentiment } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const SENTIMENT_ICONS: Record<NewsSentiment, typeof Smile> = {
  positive: Smile,
  neutral: Meh,
  negative: Frown,
};

const SENTIMENT_COLORS: Record<NewsSentiment, string> = {
  positive: 'text-success',
  neutral: 'text-muted-foreground',
  negative: 'text-destructive',
};

export default function NewsPage() {
  const { data: news, isLoading } = useNews();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sentiment, setSentiment] = useState('all');

  const categories = useMemo(() => {
    const set = new Set((news ?? []).map((n) => n.category));
    return Array.from(set);
  }, [news]);

  const sentimentCounts = useMemo(() => {
    const articles = news ?? [];
    return {
      total: articles.length,
      positive: articles.filter((a) => a.sentiment === 'positive').length,
      neutral: articles.filter((a) => a.sentiment === 'neutral').length,
      negative: articles.filter((a) => a.sentiment === 'negative').length,
    };
  }, [news]);

  const filtered = useMemo(() => {
    return (news ?? []).filter((article) => {
      const matchesSearch = !search ||
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.summary.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || article.category === category;
      const matchesSentiment = sentiment === 'all' || article.sentiment === sentiment;
      return matchesSearch && matchesCategory && matchesSentiment;
    });
  }, [news, search, category, sentiment]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">News & Insights</h2>
        <p className="mt-1 text-sm text-muted-foreground">AI-curated market news with sentiment analysis</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Newspaper className="h-8 w-8 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Total Articles</p>
              <p className="text-xl font-bold">{sentimentCounts.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Smile className="h-8 w-8 text-success" />
            <div>
              <p className="text-xs text-muted-foreground">Positive</p>
              <p className="text-xl font-bold">{sentimentCounts.positive}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Meh className="h-8 w-8 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Neutral</p>
              <p className="text-xl font-bold">{sentimentCounts.neutral}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Frown className="h-8 w-8 text-destructive" />
            <div>
              <p className="text-xs text-muted-foreground">Negative</p>
              <p className="text-xl font-bold">{sentimentCounts.negative}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search news articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sentiment} onValueChange={setSentiment}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Sentiment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sentiments</SelectItem>
            <SelectItem value="positive">Positive</SelectItem>
            <SelectItem value="neutral">Neutral</SelectItem>
            <SelectItem value="negative">Negative</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <Newspaper className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No articles found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, i) => {
            const SentimentIcon = SENTIMENT_ICONS[article.sentiment];
            return (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="flex h-full flex-col cursor-pointer hover:shadow-lg">
                  <CardContent className="flex flex-1 flex-col gap-3 p-4">
                    <div className="flex items-center justify-between">
                      <SentimentIcon className={cn('h-5 w-5', SENTIMENT_COLORS[article.sentiment])} />
                      <Badge variant="outline">{article.category}</Badge>
                    </div>
                    <p className="text-sm font-medium leading-snug">{article.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-3">{article.summary}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-2">
                      {article.tickers.map((t) => (
                        <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{article.source}</span>
                      <span>{formatRelativeTime(article.publishedAt)}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime} min
                      </span>
                    </div>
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
