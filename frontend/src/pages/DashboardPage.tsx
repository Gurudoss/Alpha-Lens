import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { cn } from '@/lib/utils';
import {
  usePortfolioSummary,
  usePortfolioAllocations,
  usePortfolioHistory,
  useHoldings,
  useTopMovers,
  useNews,
} from '@/hooks/useData';
import { formatCurrency, formatPercent, getChangeColor } from '@/utils/format';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const KPI_ICONS = [TrendingUp, TrendingDown, Activity, AlertTriangle];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: summary, isLoading: summaryLoading } = usePortfolioSummary();
  const { data: allocations, isLoading: allocLoading } = usePortfolioAllocations();
  const { data: history, isLoading: historyLoading } = usePortfolioHistory();
  const { data: holdings, isLoading: holdingsLoading } = useHoldings();
  const { data: movers, isLoading: moversLoading } = useTopMovers();
  const { data: news, isLoading: newsLoading } = useNews(3);

  const kpis = summary
    ? [
        { label: 'Total Value', value: formatCurrency(summary.totalValue), change: formatPercent(summary.dayChangePercent, true), changeValue: summary.dayChangePercent },
        { label: 'Total P&L', value: formatCurrency(summary.totalPL), change: formatPercent(summary.totalPLPercent, true), changeValue: summary.totalPLPercent },
        { label: 'Sharpe Ratio', value: summary.sharpeRatio.toFixed(2), change: 'Excellent', changeValue: 1 },
        { label: 'Max Drawdown', value: formatPercent(summary.maxDrawdown), change: 'Contained', changeValue: -1 },
      ]
    : [];

  const chartData = (history ?? []).map((p) => ({
    date: p.date,
    value: p.close,
  }));

  const topHoldings = (holdings ?? []).slice(0, 6);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))
          : kpis.map((kpi, i) => {
              const Icon = KPI_ICONS[i];
              return (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {kpi.label}
                      </CardTitle>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{kpi.value}</div>
                      <p className={cn('mt-1 text-xs', getChangeColor(kpi.changeValue))}>
                        {kpi.change}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {historyLoading ? (
              <Skeleton className="h-72" />
            ) : (
              <ResponsiveContainer width="100%" height={288}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis
                    dataKey="date"
                    stroke="var(--muted-foreground)"
                    fontSize={12}
                    tickFormatter={(v) => v.slice(5)}
                  />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--popover)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sector Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            {allocLoading ? (
              <Skeleton className="h-72" />
            ) : (
              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={allocations ?? []}
                      dataKey="percent"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                    >
                      {(allocations ?? []).map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--popover)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  {(allocations ?? []).map((a) => (
                    <div key={a.name} className="flex items-center gap-1.5 text-xs">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: a.color }} />
                      <span className="text-muted-foreground">{a.name}</span>
                      <span className="font-medium">{a.percent.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Holdings</CardTitle>
          </CardHeader>
          <CardContent>
            {holdingsLoading ? (
              <div className="flex flex-col gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {topHoldings.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => navigate(`/research/${h.ticker}`)}
                    className="flex items-center justify-between rounded-md p-2 text-left hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback style={{ backgroundColor: h.logoColor }}>
                          {h.ticker.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{h.ticker}</p>
                        <p className="text-xs text-muted-foreground">{h.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatCurrency(h.marketValue)}</p>
                      <p className={cn('text-xs', getChangeColor(h.unrealizedPLPercent))}>
                        {formatPercent(h.unrealizedPLPercent, true)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Market Movers</CardTitle>
          </CardHeader>
          <CardContent>
            {moversLoading ? (
              <Skeleton className="h-72" />
            ) : (
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 text-xs font-medium uppercase text-success">Top Gainers</p>
                  <div className="flex flex-col gap-1">
                    {(movers?.gainers ?? []).slice(0, 4).map((c) => (
                      <button
                        key={c.id}
                        onClick={() => navigate(`/research/${c.ticker}`)}
                        className="flex items-center justify-between rounded-md p-1.5 hover:bg-accent"
                      >
                        <span className="text-sm font-medium">{c.ticker}</span>
                        <span className="flex items-center gap-1 text-xs text-success">
                          <ArrowUpRight className="h-3 w-3" />
                          {formatPercent(c.changePercent, true)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium uppercase text-destructive">Top Losers</p>
                  <div className="flex flex-col gap-1">
                    {(movers?.losers ?? []).slice(0, 4).map((c) => (
                      <button
                        key={c.id}
                        onClick={() => navigate(`/research/${c.ticker}`)}
                        className="flex items-center justify-between rounded-md p-1.5 hover:bg-accent"
                      >
                        <span className="text-sm font-medium">{c.ticker}</span>
                        <span className="flex items-center gap-1 text-xs text-destructive">
                          <ArrowDownRight className="h-3 w-3" />
                          {formatPercent(c.changePercent, true)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest News</CardTitle>
        </CardHeader>
        <CardContent>
          {newsLoading ? (
            <div className="grid gap-4 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {(news ?? []).map((article) => (
                <button
                  key={article.id}
                  onClick={() => navigate('/news')}
                  className="flex flex-col gap-2 rounded-md border border-border p-3 text-left hover:bg-accent"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant={article.sentiment === 'positive' ? 'default' : article.sentiment === 'negative' ? 'destructive' : 'secondary'}>
                      {article.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{article.source}</span>
                  </div>
                  <p className="text-sm font-medium line-clamp-2">{article.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{article.summary}</p>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
