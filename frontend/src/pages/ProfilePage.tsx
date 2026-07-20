import { motion } from 'framer-motion';
import { Mail, Building2, Briefcase, Clock, MapPin, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { useHoldings, usePortfolioSummary } from '@/hooks/useData';
import { formatCurrency, formatPercent, formatDate, getChangeColor } from '@/utils/format';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrator',
  portfolio_manager: 'Portfolio Manager',
  analyst: 'Analyst',
  viewer: 'Viewer',
};

const KPI_ICONS = [Briefcase, DollarSign, TrendingUp, Activity];

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const { data: holdings, isLoading: holdingsLoading } = useHoldings();
  const { data: summary, isLoading: summaryLoading } = usePortfolioSummary();

  const kpis = summary
    ? [
        { label: 'Holdings', value: String(summary.totalHoldings) },
        { label: 'Portfolio Value', value: formatCurrency(summary.totalValue) },
        { label: 'Total P&L', value: formatCurrency(summary.totalPL), sub: formatPercent(summary.totalPLPercent, true), subValue: summary.totalPLPercent },
        { label: 'Sharpe Ratio', value: summary.sharpeRatio.toFixed(2) },
      ]
    : [];

  const topHoldings = (holdings ?? []).slice(0, 5);

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card>
          <CardContent className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:items-start">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                {user?.initials ?? 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold">
                  {user ? `${user.firstName} ${user.lastName}` : 'User'}
                </h2>
                <Badge variant="secondary">
                  {user ? ROLE_LABELS[user.role] : 'User'}
                </Badge>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {user?.email}
                </span>
                <span className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  {user?.organization}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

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

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {[
              { icon: Mail, label: 'Email', value: user?.email },
              { icon: Building2, label: 'Organization', value: user?.organization },
              { icon: Briefcase, label: 'Role', value: user ? ROLE_LABELS[user.role] : undefined },
              { icon: Clock, label: 'Last Login', value: user ? formatDate(user.lastLogin, { hour: 'numeric', minute: '2-digit' }) : undefined },
              { icon: MapPin, label: 'Location', value: 'New York, USA' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium">{item.value ?? '—'}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Positions</CardTitle>
          </CardHeader>
          <CardContent>
            {holdingsLoading ? (
              <div className="flex flex-col gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {topHoldings.map((h) => (
                  <div key={h.id} className="flex items-center justify-between rounded-md p-2 hover:bg-accent">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white"
                        style={{ backgroundColor: h.logoColor }}
                      >
                        {h.ticker.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{h.ticker}</p>
                        <p className="text-xs text-muted-foreground">{h.shares} shares</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatCurrency(h.marketValue)}</p>
                      <p className={cn('text-xs', getChangeColor(h.unrealizedPLPercent))}>
                        {formatPercent(h.unrealizedPLPercent, true)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
