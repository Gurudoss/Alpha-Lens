import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  Star,
  Sparkles,
  FileSearch,
  Newspaper,
  FileText,
  BarChart3,
  ShieldAlert,
  Settings,
  UserCircle,
  LineChart,
  ChevronLeft,
  ChevronRight,
  LogOut,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Search,
  Star,
  Sparkles,
  FileSearch,
  Newspaper,
  FileText,
  BarChart3,
  ShieldAlert,
  Settings,
  UserCircle,
};

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_ITEMS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Watchlist', path: '/watchlist', icon: 'Star' },
    ],
  },
  {
    label: 'Research',
    items: [
      { label: 'Search', path: '/search', icon: 'Search' },
      { label: 'AI Assistant', path: '/chat', icon: 'Sparkles' },
      { label: 'Research', path: '/research/:ticker', icon: 'FileSearch' },
      { label: 'News', path: '/news', icon: 'Newspaper' },
      { label: 'Memos', path: '/memo', icon: 'FileText' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { label: 'Analytics', path: '/analytics', icon: 'BarChart3' },
      { label: 'Risk', path: '/risk', icon: 'ShieldAlert' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', path: '/settings', icon: 'Settings' },
      { label: 'Profile', path: '/profile', icon: 'UserCircle' },
      { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    ],
  },
];

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-sidebar text-sidebar-foreground"
    >
      <div className="flex h-16 items-center gap-2 border-b border-border px-4">
        <LineChart className="h-6 w-6 shrink-0 text-primary" />
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg font-bold"
          >
            AlphaLens
          </motion.span>
        )}
      </div>

      <ScrollArea className="flex-1 px-2">
        <nav className="flex flex-col gap-4 py-4">
          {NAV_ITEMS.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              {!collapsed && (
                <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const Icon = ICON_MAP[item.icon] ?? LayoutDashboard;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        collapsed && 'justify-center',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.div
                            layoutId="sidebar-active"
                            className="absolute inset-0 rounded-md bg-primary"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <Icon className="relative h-5 w-5 shrink-0" />
                        {!collapsed && (
                          <span className="relative">{item.label}</span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="border-t border-border p-2">
        <div
          className={cn(
            'flex items-center gap-3 rounded-md p-2',
            collapsed && 'justify-center',
          )}
        >
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-primary text-xs text-primary-foreground">
              {user?.initials ?? 'U'}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">
                {user ? `${user.firstName} ${user.lastName}` : 'User'}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {user?.email ?? ''}
              </span>
            </div>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="h-8 w-8 shrink-0"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <Button
        variant="outline"
        size="icon"
        onClick={toggleSidebar}
        className="absolute -right-4 top-20 z-50 h-8 w-8 rounded-full border bg-background"
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </Button>
    </motion.aside>
  );
}
