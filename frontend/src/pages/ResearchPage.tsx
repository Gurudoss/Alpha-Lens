import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Sparkles,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';
import {
  useCompany,
  usePriceHistory,
  useFinancialStatement,
  useNewsByTicker,
  useWatchlist,
  useAddToWatchlist,
} from '@/hooks/useData';
import { TIME_RANGES } from '@/constants';
import type { TimeRange, FinancialStatementType } from '@/types';
import { formatCurrency, formatCompactCurrency, formatNumber, formatPercent, getChangeColor, formatDate } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ResearchPage() {
  const { ticker = '' } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: company, isLoading } = useCompany(ticker);
  const [timeRange, setTimeRange] = useState<TimeRange>('1M');
  const { data: priceHistory, isLoading: priceLoading } = usePriceHistory(ticker, timeRange);
  const [statementType, setStatementType] = useState<FinancialStatementType>('income');
  const { data: financials, isLoading: finLoading } = useFinancialStatement(ticker, statementType);
  const { data: news } = useNewsByTicker(ticker);
  const { data: watchlist } = useWatchlist();
  const addMutation = useAddToWatchlist();

  const isWatched = (watchlist ?? []).some((w) => w.ticker === ticker);

  const handleWatch = () => {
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
  };

  const priceData = (priceHistory ?? []).map((p) => ({
    date: p.date.slice(5),
    close: p.close,
    volume: p.volume,
  }));

  const stats = company
    ? [
        { label: 'Market Cap', value: formatCompactCurrency(company.marketCap) },
        { label: 'P/E Ratio', value: company.peRatio.toFixed(2) },
        { label: 'EPS', value: `$${company.eps.toFixed(2)}` },
        { label: 'Dividend Yield', value: `${company.dividendYield.toFixed(2)}%` },
        { label: 'Beta', value: company.beta.toFixed(2) },
        { label: '52W High', value: formatCurrency(company.high52) },
        { label: '52W Low', value: formatCurrency(company.low52) },
        { label: 'Volume', value: formatNumber(company.volume, true) },
        { label: 'Avg Volume', value: formatNumber(company.avgVolume, true) },
        { label: 'Employees', value: formatNumber(company.employees) },
      ]
    : [];

  return (
    <div className="flex flex-col gap-6">
      <Button variant="ghost" onClick={() => navigate(-1)} className="w-fit">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      {isLoading ? (
        <Skeleton className="h-24" />
      ) : company ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-lg text-lg font-bold text-white"
              style={{ backgroundColor: company.logoColor }}
            >
              {company.ticker.slice(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">{company.ticker}</h2>
                <Badge variant="outline">{company.exchange}</Badge>
                <Badge variant="secondary">{company.sector}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{company.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-2xl font-bold">{formatCurrency(company.price)}</p>
              <p className={cn('flex items-center justify-end gap-1 text-sm', getChangeColor(company.changePercent))}>
                {company.changePercent > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {formatPercent(company.changePercent, true)}
              </p>
            </div>
            <Button variant={isWatched ? 'default' : 'outline'} onClick={handleWatch} disabled={isWatched}>
              <Star className="mr-2 h-4 w-4" />
              {isWatched ? 'Watching' : 'Watch'}
            </Button>
            <Button onClick={() => navigate('/chat')}>
              <Sparkles className="mr-2 h-4 w-4" />
              AI Analyze
            </Button>
          </div>
        </motion.div>
      ) : null}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Price Chart</CardTitle>
          <div className="flex gap-1">
            {TIME_RANGES.map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setTimeRange(range)}
              >
                {range}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          {priceLoading ? (
            <Skeleton className="h-72" />
          ) : (
            <ResponsiveContainer width="100%" height={288}>
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--popover)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="close" stroke="var(--primary)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Volume</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={priceData}>
              <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--popover)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="volume" fill="var(--primary)" opacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-sm font-bold">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          {company && (
            <Card>
              <CardHeader>
                <CardTitle>Company Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{company.description}</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-xs text-muted-foreground">CEO</p>
                    <p className="text-sm font-medium">{company.ceo}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Founded</p>
                    <p className="text-sm font-medium">{company.founded}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Country</p>
                    <p className="text-sm font-medium">{company.country}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Industry</p>
                    <p className="text-sm font-medium">{company.industry}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {(news ?? []).slice(0, 3).map((article) => (
              <Card key={article.id}>
                <CardContent className="p-4">
                  <Badge variant={article.sentiment === 'positive' ? 'default' : article.sentiment === 'negative' ? 'destructive' : 'secondary'}>
                    {article.category}
                  </Badge>
                  <p className="mt-2 text-sm font-medium">{article.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatRelativeTime(article.publishedAt)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="financials" className="flex flex-col gap-4">
          <div className="flex gap-2">
            {(['income', 'balance', 'cashflow'] as FinancialStatementType[]).map((type) => (
              <Button
                key={type}
                variant={statementType === type ? 'default' : 'outline'}
                onClick={() => setStatementType(type)}
              >
                {type === 'income' ? 'Income Statement' : type === 'balance' ? 'Balance Sheet' : 'Cash Flow'}
              </Button>
            ))}
          </div>
          {finLoading ? (
            <Skeleton className="h-96" />
          ) : financials ? (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Line Item</TableHead>
                      {financials.periods.map((p) => (
                        <TableHead key={p} className="text-right">{p}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {financials.lineItems.map((item) => (
                      <TableRow
                        key={item.label}
                        className={cn(
                          item.isTotal && 'border-t-2 font-bold',
                          item.isSubtotal && 'font-semibold',
                        )}
                      >
                        <TableCell
                          className={cn(
                            'text-sm',
                            item.indent && 'pl-8 text-muted-foreground',
                            item.isTotal && 'font-bold',
                            item.isSubtotal && 'font-semibold',
                          )}
                        >
                          {item.label}
                        </TableCell>
                        {item.values.map((val, i) => (
                          <TableCell
                            key={i}
                            className={cn(
                              'text-right text-sm',
                              val < 0 && 'text-destructive',
                              item.isTotal && 'font-bold',
                              item.isSubtotal && 'font-semibold',
                            )}
                          >
                            {formatNumber(val)}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        <TabsContent value="news" className="flex flex-col gap-3">
          {(news ?? []).length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No news found for this ticker.</p>
          ) : (
            (news ?? []).map((article) => (
              <Card key={article.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={article.sentiment === 'positive' ? 'default' : article.sentiment === 'negative' ? 'destructive' : 'secondary'}>
                        {article.sentiment}
                      </Badge>
                      <Badge variant="outline">{article.category}</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(article.publishedAt)} · {article.readTime} min read
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium">{article.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{article.summary}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{article.source}</p>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function formatRelativeTime(date: string): string {
  const d = new Date(date);
  const diff = Date.now() - d.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return 'just now';
}
