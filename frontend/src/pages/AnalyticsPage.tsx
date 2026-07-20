import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown, Activity, Gauge } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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
  useHoldings,
  usePortfolioSummary,
  usePortfolioAllocations,
  usePortfolioHistory,
} from '@/hooks/useData';
import { formatCurrency, formatPercent, getChangeColor } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const KPI_ICONS = [TrendingUp, TrendingDown, Activity, Gauge];

export default function AnalyticsPage() {
  const { toast } = useToast();
  const { data: holdings, isLoading: holdingsLoading } = useHoldings();
  const { data: summary, isLoading: summaryLoading } = usePortfolioSummary();
  const { data: allocations, isLoading: allocLoading } = usePortfolioAllocations();
  const { data: history, isLoading: historyLoading } = usePortfolioHistory();

  const kpis = summary
    ? [
        { label: 'Total Value', value: formatCurrency(summary.totalValue) },
        { label: 'Total P&L', value: formatCurrency(summary.totalPL), sub: formatPercent(summary.totalPLPercent, true), subValue: summary.totalPLPercent },
        { label: 'Sharpe Ratio', value: summary.sharpeRatio.toFixed(2) },
        { label: 'Volatility', value: `${summary.volatility.toFixed(2)}%` },
      ]
    : [];

  const chartData = (history ?? []).map((p) => ({ date: p.date.slice(5), value: p.close }));

  const topHoldings = (holdings ?? []).slice(0, 8).map((h) => ({
    name: h.ticker,
    weight: h.weight,
    color: h.logoColor,
  }));

  const diversification = summary?.diversificationScore ?? 0;

  const handleExport = () => {
    toast({ title: 'Export started', description: 'Your portfolio analytics are being exported as CSV.' });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Portfolio Analytics</h2>
          <p className="mt-1 text-sm text-muted-foreground">Detailed analysis of your portfolio</p>
        </div>
        <Button variant="outline" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28" />)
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
                      <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.label}</CardTitle>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{kpi.value}</div>
                      {kpi.sub && (
                        <p className={cn('mt-1 text-xs', getChangeColor(kpi.subValue ?? 0))}>{kpi.sub}</p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
      </div>

      <Card>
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
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Position Breakdown (Top 8)</CardTitle>
          </CardHeader>
          <CardContent>
            {holdingsLoading ? (
              <Skeleton className="h-64" />
            ) : (
              <ResponsiveContainer width="100%" height={256}>
                <BarChart data={topHoldings} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis type="category" dataKey="name" stroke="var(--muted-foreground)" fontSize={11} width={50} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                  <Bar dataKey="weight" fill="var(--primary)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Diversification Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Diversified', value: diversification },
                        { name: 'Remaining', value: 100 - diversification },
                      ]}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={90}
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={0}
                    >
                      <Cell fill="var(--primary)" />
                      <Cell fill="var(--muted)" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{diversification}</span>
                  <span className="text-xs text-muted-foreground">out of 100</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {diversification >= 70 ? 'Well diversified' : diversification >= 50 ? 'Moderately diversified' : 'Consider diversifying'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sector Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            {allocLoading ? (
              <Skeleton className="h-64" />
            ) : (
              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={allocations ?? []} dataKey="percent" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2}>
                      {(allocations ?? []).map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px' }} />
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

        <Card>
          <CardHeader>
            <CardTitle>Sector Exposure</CardTitle>
          </CardHeader>
          <CardContent>
            {allocLoading ? (
              <Skeleton className="h-64" />
            ) : (
              <ResponsiveContainer width="100%" height={256}>
                <BarChart data={allocations ?? []} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={11} />
                  <YAxis type="category" dataKey="name" stroke="var(--muted-foreground)" fontSize={11} width={80} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                  <Bar dataKey="percent" radius={[0, 4, 4, 0]}>
                    {(allocations ?? []).map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Full Holdings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {holdingsLoading ? (
            <Skeleton className="h-96" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticker</TableHead>
                  <TableHead className="text-right">Shares</TableHead>
                  <TableHead className="text-right">Avg Cost</TableHead>
                  <TableHead className="text-right">Current</TableHead>
                  <TableHead className="text-right">Market Value</TableHead>
                  <TableHead className="text-right">P&L</TableHead>
                  <TableHead className="text-right">P&L %</TableHead>
                  <TableHead className="text-right">Weight</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(holdings ?? []).map((h) => (
                  <TableRow key={h.id}>
                    <TableCell className="font-medium">{h.ticker}</TableCell>
                    <TableCell className="text-right">{h.shares}</TableCell>
                    <TableCell className="text-right">{formatCurrency(h.avgCost)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(h.currentPrice)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(h.marketValue)}</TableCell>
                    <TableCell className={cn('text-right', getChangeColor(h.unrealizedPL))}>
                      {formatCurrency(h.unrealizedPL)}
                    </TableCell>
                    <TableCell className={cn('text-right', getChangeColor(h.unrealizedPLPercent))}>
                      {formatPercent(h.unrealizedPLPercent, true)}
                    </TableCell>
                    <TableCell className="text-right">{formatPercent(h.weight)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
