import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import {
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
import { useRiskMetrics, useRiskExposures } from '@/hooks/useData';
import { formatCurrency, formatPercent } from '@/utils/format';
import type { RiskStatus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const STATUS_CONFIG: Record<RiskStatus, { label: string; color: string; icon: typeof CheckCircle; badgeVariant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  low: { label: 'Low', color: 'text-success', icon: CheckCircle, badgeVariant: 'default' },
  moderate: { label: 'Moderate', color: 'text-yellow-500', icon: AlertTriangle, badgeVariant: 'secondary' },
  high: { label: 'High', color: 'text-orange-500', icon: AlertTriangle, badgeVariant: 'destructive' },
  extreme: { label: 'Extreme', color: 'text-destructive', icon: XCircle, badgeVariant: 'destructive' },
};

function getUtilizationColor(util: number): string {
  if (util >= 100) return 'bg-destructive';
  if (util >= 80) return 'bg-yellow-500';
  return 'bg-success';
}

export default function RiskPage() {
  const { data: metrics, isLoading: metricsLoading } = useRiskMetrics();
  const { data: exposures, isLoading: expLoading } = useRiskExposures();

  const overallScore = metrics
    ? Math.round(metrics.reduce((acc, m) => {
        const weight: Record<RiskStatus, number> = { low: 0, moderate: 1, high: 2, extreme: 3 };
        return acc + weight[m.status];
      }, 0) / metrics.length * 33)
    : 0;

  const activeAlerts = (metrics ?? []).filter((m) => m.status === 'high' || m.status === 'moderate');

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Risk Dashboard</h2>
        <p className="mt-1 text-sm text-muted-foreground">Monitor and manage portfolio risk exposure</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Overall Risk Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              <div className="relative h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Risk', value: overallScore },
                        { name: 'Safe', value: 100 - overallScore },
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
                      <Cell fill={overallScore > 66 ? 'var(--destructive)' : overallScore > 33 ? 'var(--yellow-500)' : 'var(--success)'} />
                      <Cell fill="var(--muted)" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{overallScore}</span>
                  <span className="text-xs text-muted-foreground">risk score</span>
                </div>
              </div>
              <Badge variant={overallScore > 66 ? 'destructive' : overallScore > 33 ? 'secondary' : 'default'}>
                {overallScore > 66 ? 'High Risk' : overallScore > 33 ? 'Moderate Risk' : 'Low Risk'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Risk Metrics</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {metricsLoading ? (
              <Skeleton className="h-96" />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead className="text-right">Benchmark</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(metrics ?? []).map((m) => {
                    const config = STATUS_CONFIG[m.status];
                    const Icon = config.icon;
                    return (
                      <TableRow key={m.metric}>
                        <TableCell>
                          <p className="text-sm font-medium">{m.metric}</p>
                          <p className="text-xs text-muted-foreground">{m.description}</p>
                        </TableCell>
                        <TableCell className="text-right text-sm font-medium">
                          {m.metric.includes('%') || m.metric.includes('Drawdown') || m.metric.includes('VaR')
                            ? formatPercent(m.value)
                            : m.value.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right text-sm text-muted-foreground">
                          {m.metric.includes('%') || m.metric.includes('Drawdown') || m.metric.includes('VaR')
                            ? formatPercent(m.benchmark)
                            : m.benchmark.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={config.badgeVariant} className="flex w-fit items-center gap-1">
                            <Icon className={cn('h-3 w-3', config.color)} />
                            {config.label}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sector Exposure</CardTitle>
        </CardHeader>
        <CardContent>
          {expLoading ? (
            <Skeleton className="h-64" />
          ) : (
            <ResponsiveContainer width="100%" height={256}>
              <BarChart data={exposures ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="sector" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--popover)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Bar dataKey="exposure" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="limit" fill="var(--muted)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exposure Utilization</CardTitle>
        </CardHeader>
        <CardContent>
          {expLoading ? (
            <Skeleton className="h-64" />
          ) : (
            <div className="flex flex-col gap-4">
              {(exposures ?? []).map((exp) => (
                <div key={exp.sector}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">{exp.sector}</span>
                    <span className="text-muted-foreground">
                      {formatCurrency(exp.exposure)} / {formatCurrency(exp.limit)} ({formatPercent(exp.utilization)})
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(exp.utilization, 100)}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn('h-full rounded-full', getUtilizationColor(exp.utilization))}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Risk Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          {activeAlerts.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">No active risk alerts.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {activeAlerts.map((alert) => {
                const config = STATUS_CONFIG[alert.status];
                const Icon = config.icon;
                return (
                  <div
                    key={alert.metric}
                    className={cn(
                      'flex items-start gap-3 rounded-md border p-3',
                      alert.status === 'high' ? 'border-destructive/30 bg-destructive/5' : 'border-yellow-500/30 bg-yellow-500/5',
                    )}
                  >
                    <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', config.color)} />
                    <div>
                      <p className="text-sm font-medium">{alert.metric}</p>
                      <p className="text-xs text-muted-foreground">{alert.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
