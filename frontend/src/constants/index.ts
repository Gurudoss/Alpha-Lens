import type { Sector, TimeRange } from '@/types';

export const APP_NAME = 'AlphaLens';
export const APP_TAGLINE = 'AI-Powered Investment Intelligence Platform';

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '/api';

export const TOKEN_STORAGE_KEY = 'alphalens_token';
export const REFRESH_TOKEN_STORAGE_KEY = 'alphalens_refresh_token';
export const SESSION_STORAGE_KEY = 'alphalens_session';
export const THEME_STORAGE_KEY = 'alphalens_theme';
export const SIDEBAR_STORAGE_KEY = 'alphalens_sidebar_collapsed';

export const SESSION_DURATION_MS = 30 * 60 * 1000;
export const SESSION_WARNING_MS = 5 * 60 * 1000;
export const REFRESH_THRESHOLD_MS = 5 * 60 * 1000;

export const SECTORS: Sector[] = [
  'Technology',
  'Healthcare',
  'Financials',
  'Consumer',
  'Energy',
  'Industrials',
  'Materials',
  'Utilities',
  'Real Estate',
  'Communication',
];

export const SECTOR_COLORS: Record<Sector, string> = {
  Technology: '#3b82f6',
  Healthcare: '#10b981',
  Financials: '#f59e0b',
  Consumer: '#ec4899',
  Energy: '#ef4444',
  Industrials: '#8b5cf6',
  Materials: '#14b8a6',
  Utilities: '#6366f1',
  'Real Estate': '#f97316',
  Communication: '#06b6d4',
};

export const TIME_RANGES: TimeRange[] = ['1D', '1W', '1M', '3M', '6M', '1Y', '5Y', 'MAX'];

export const EXCHANGES = ['NASDAQ', 'NYSE', 'LSE', 'TSE', 'HKEX', 'EURONEXT'];

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_ITEMS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Portfolio', path: '/portfolio', icon: 'Briefcase' },
      { label: 'Watchlist', path: '/watchlist', icon: 'Eye' },
    ],
  },
  {
    label: 'Research',
    items: [
      { label: 'Companies', path: '/companies', icon: 'Building2' },
      { label: 'AI Assistant', path: '/assistant', icon: 'MessageSquare' },
      { label: 'News & Insights', path: '/news', icon: 'Newspaper' },
      { label: 'Memos', path: '/memos', icon: 'FileText' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { label: 'Risk Analysis', path: '/risk', icon: 'ShieldAlert' },
      { label: 'Screener', path: '/screener', icon: 'Filter' },
    ],
  },
  {
    label: 'Account',
    items: [
      { label: 'Settings', path: '/settings', icon: 'Settings' },
      { label: 'Notifications', path: '/notifications', icon: 'Bell' },
    ],
  },
];

export const CHART_COLORS = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#ef4444',
  '#14b8a6',
  '#6366f1',
  '#f97316',
  '#06b6d4',
];
