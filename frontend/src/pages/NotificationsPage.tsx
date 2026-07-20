import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bell,
  TrendingUp,
  Newspaper,
  FileText,
  Sparkles,
  Settings,
  CheckCheck,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNotifications, useMarkNotificationRead } from '@/hooks/useData';
import { formatRelativeTime } from '@/utils/format';
import { useToast } from '@/hooks/use-toast';
import type { NotificationType } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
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

const TYPE_ICONS: Record<NotificationType, typeof Bell> = {
  price_alert: TrendingUp,
  news: Newspaper,
  report: FileText,
  system: Settings,
  ai_insight: Sparkles,
};

const TYPE_LABELS: Record<NotificationType, string> = {
  price_alert: 'Price Alert',
  news: 'News',
  report: 'Report',
  system: 'System',
  ai_insight: 'AI Insight',
};

const TYPE_VARIANT: Record<NotificationType, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  price_alert: 'default',
  news: 'secondary',
  report: 'outline',
  system: 'outline',
  ai_insight: 'default',
};

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: notifications, isLoading } = useNotifications();
  const markRead = useMarkNotificationRead();
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return notifications ?? [];
    if (filter === 'unread') return (notifications ?? []).filter((n) => !n.read);
    return (notifications ?? []).filter((n) => n.type === filter);
  }, [notifications, filter]);

  const unreadCount = (notifications ?? []).filter((n) => !n.read).length;

  const handleMarkRead = (id: string) => {
    markRead.mutate(id);
    toast({ title: 'Marked as read' });
  };

  const handleMarkAllRead = () => {
    (notifications ?? []).filter((n) => !n.read).forEach((n) => markRead.mutate(n.id));
    toast({ title: 'All notifications marked as read' });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Notifications</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={handleMarkAllRead}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
        )}
      </div>

      <Select value={filter} onValueChange={setFilter}>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Filter notifications" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Notifications</SelectItem>
          <SelectItem value="unread">Unread Only</SelectItem>
          <SelectItem value="price_alert">Price Alerts</SelectItem>
          <SelectItem value="news">News</SelectItem>
          <SelectItem value="report">Reports</SelectItem>
          <SelectItem value="system">System</SelectItem>
          <SelectItem value="ai_insight">AI Insights</SelectItem>
        </SelectContent>
      </Select>

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <Bell className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No notifications found.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((notif, i) => {
            const Icon = TYPE_ICONS[notif.type];
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={cn(!notif.read && 'border-primary/30')}>
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                      notif.read ? 'bg-muted' : 'bg-primary/10',
                    )}>
                      <Icon className={cn('h-5 w-5', notif.read ? 'text-muted-foreground' : 'text-primary')} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{notif.title}</p>
                        <Badge variant={TYPE_VARIANT[notif.type]} className="text-xs">
                          {TYPE_LABELS[notif.type]}
                        </Badge>
                        {!notif.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{notif.message}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{formatRelativeTime(notif.timestamp)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {notif.actionUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(notif.actionUrl!)}
                        >
                          View
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      )}
                      {!notif.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleMarkRead(notif.id)}
                        >
                          Mark Read
                        </Button>
                      )}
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
