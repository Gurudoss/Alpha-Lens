export type UserRole = 'admin' | 'analyst' | 'viewer' | 'portfolio_manager';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  initials: string;
  organization: string;
  lastLogin: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export type Sector =
  | 'Technology'
  | 'Healthcare'
  | 'Financials'
  | 'Consumer'
  | 'Energy'
  | 'Industrials'
  | 'Materials'
  | 'Utilities'
  | 'Real Estate'
  | 'Communication';

export interface Company {
  id: string;
  ticker: string;
  name: string;
  exchange: string;
  sector: Sector;
  industry: string;
  marketCap: number;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  avgVolume: number;
  peRatio: number;
  eps: number;
  dividendYield: number;
  beta: number;
  high52: number;
  low52: number;
  description: string;
  logoColor: string;
  country: string;
  employees: number;
  website: string;
  founded: number;
  ceo: string;
}

export interface FinancialLineItem {
  label: string;
  values: number[];
  isTotal?: boolean;
  isSubtotal?: boolean;
  indent?: boolean;
}

export type FinancialStatementType = 'income' | 'balance' | 'cashflow';

export interface FinancialStatement {
  type: FinancialStatementType;
  periods: string[];
  currency: string;
  lineItems: FinancialLineItem[];
}

export interface Holding {
  id: string;
  ticker: string;
  name: string;
  sector: Sector;
  shares: number;
  avgCost: number;
  currentPrice: number;
  marketValue: number;
  costBasis: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
  weight: number;
  logoColor: string;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalPL: number;
  totalPLPercent: number;
  dayChange: number;
  dayChangePercent: number;
  totalHoldings: number;
  diversificationScore: number;
  sharpeRatio: number;
  volatility: number;
  maxDrawdown: number;
}

export interface AllocationItem {
  name: string;
  value: number;
  percent: number;
  color: string;
}

export interface PricePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type TimeRange = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'MAX';

export interface WatchlistEntry {
  id: string;
  ticker: string;
  name: string;
  price: number;
  changePercent: number;
  marketCap: number;
  sector: Sector;
  logoColor: string;
  addedAt: string;
  notes?: string;
  targetPrice?: number;
  alertAbove?: number;
  alertBelow?: number;
}

export type ChatRole = 'user' | 'assistant' | 'system';

export interface Citation {
  id: string;
  source: string;
  title: string;
  url?: string;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
  citations?: Citation[];
  isStreaming?: boolean;
}

export interface ChatThread {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export type NewsSentiment = 'positive' | 'neutral' | 'negative';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  sentiment: NewsSentiment;
  sentimentScore: number;
  tickers: string[];
  category: string;
  imageUrl?: string;
  readTime: number;
}

export type RiskStatus = 'low' | 'moderate' | 'high' | 'extreme';

export interface RiskMetric {
  metric: string;
  value: number;
  benchmark: number;
  status: RiskStatus;
  description: string;
}

export interface RiskExposure {
  sector: string;
  exposure: number;
  limit: number;
  utilization: number;
}

export type NotificationType = 'price_alert' | 'news' | 'report' | 'system' | 'ai_insight';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export type InvestmentRecommendation = 'Buy' | 'Hold' | 'Sell' | 'Accumulate' | 'Reduce';
export type MemoStatus = 'draft' | 'review' | 'published';

export interface InvestmentMemo {
  id: string;
  title: string;
  company: string;
  ticker: string;
  recommendation: InvestmentRecommendation;
  rating: number;
  thesis: string;
  keyPoints: string[];
  risks: string[];
  targetPrice: number;
  currentPrice: number;
  upsidePercent: number;
  author: string;
  status: MemoStatus;
  updatedAt: string;
  content: string;
}
