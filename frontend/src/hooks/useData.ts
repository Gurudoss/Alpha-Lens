import { useQuery } from '@tanstack/react-query';
import {
  COMPANIES,
  HOLDINGS,
  PORTFOLIO_SUMMARY,
  PORTFOLIO_ALLOCATIONS,
  PORTFOLIO_HISTORY,
  WATCHLIST,
  NEWS_ARTICLES,
  RISK_METRICS,
  RISK_EXPOSURES,
  INVESTMENT_MEMOS,
  CHAT_THREADS,
  NOTIFICATIONS,
  INCOME_STATEMENT,
  BALANCE_SHEET,
  CASHFLOW_STATEMENT,
  getPriceHistory,
} from '@/services/mockData';
import type {
  Company,
  Holding,
  PortfolioSummary,
  AllocationItem,
  PricePoint,
  WatchlistEntry,
  NewsArticle,
  RiskMetric,
  RiskExposure,
  InvestmentMemo,
  ChatThread,
  AppNotification,
  FinancialStatement,
  FinancialStatementType,
  TimeRange,
} from '@/types';

export function useCompanies() {
  return useQuery({
    queryKey: ['companies'],
    queryFn: async (): Promise<Company[]> => COMPANIES,
    staleTime: 60_000,
  });
}

export function useCompany(ticker: string) {
  return useQuery({
    queryKey: ['company', ticker],
    queryFn: async (): Promise<Company | undefined> =>
      COMPANIES.find((c) => c.ticker === ticker),
    enabled: !!ticker,
  });
}

export function useCompanySearch(query: string, filters?: { sector?: string; exchange?: string; sortBy?: string; sortDir?: string }) {
  return useQuery({
    queryKey: ['company-search', query, filters],
    queryFn: async (): Promise<Company[]> => {
      let results = [...COMPANIES];
      if (query) {
        const q = query.toLowerCase();
        results = results.filter(
          (c) =>
            c.ticker.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q),
        );
      }
      if (filters?.sector && filters.sector !== 'all') {
        results = results.filter((c) => c.sector === filters.sector);
      }
      if (filters?.exchange && filters.exchange !== 'all') {
        results = results.filter((c) => c.exchange === filters.exchange);
      }
      if (filters?.sortBy) {
        const dir = filters.sortDir === 'desc' ? -1 : 1;
        results.sort((a, b) => {
          const av = (a as unknown as Record<string, unknown>)[filters.sortBy!] as number;
          const bv = (b as unknown as Record<string, unknown>)[filters.sortBy!] as number;
          return (av - bv) * dir;
        });
      }
      return results;
    },
  });
}

export function useHoldings() {
  return useQuery({
    queryKey: ['holdings'],
    queryFn: async (): Promise<Holding[]> => HOLDINGS,
    staleTime: 60_000,
  });
}

export function usePortfolioSummary() {
  return useQuery({
    queryKey: ['portfolio-summary'],
    queryFn: async (): Promise<PortfolioSummary> => PORTFOLIO_SUMMARY,
    staleTime: 60_000,
  });
}

export function usePortfolioAllocations() {
  return useQuery({
    queryKey: ['portfolio-allocations'],
    queryFn: async (): Promise<AllocationItem[]> => PORTFOLIO_ALLOCATIONS,
    staleTime: 60_000,
  });
}

export function usePortfolioHistory() {
  return useQuery({
    queryKey: ['portfolio-history'],
    queryFn: async (): Promise<PricePoint[]> => PORTFOLIO_HISTORY,
    staleTime: 60_000,
  });
}

export function usePriceHistory(ticker: string, range: TimeRange) {
  return useQuery({
    queryKey: ['price-history', ticker, range],
    queryFn: async (): Promise<PricePoint[]> => getPriceHistory(ticker, range),
    enabled: !!ticker,
    staleTime: 60_000,
  });
}

export function useWatchlist() {
  return useQuery({
    queryKey: ['watchlist'],
    queryFn: async (): Promise<WatchlistEntry[]> => WATCHLIST,
    staleTime: 60_000,
  });
}

export function useAddToWatchlist() {
  return {
    mutate: (entry: WatchlistEntry) => entry,
    mutateAsync: async (entry: WatchlistEntry) => entry,
  };
}

export function useRemoveFromWatchlist() {
  return {
    mutate: (id: string) => id,
    mutateAsync: async (id: string) => id,
  };
}

export function useTopMovers() {
  return useQuery({
    queryKey: ['top-movers'],
    queryFn: async () => {
      const sorted = [...COMPANIES].sort((a, b) => b.changePercent - a.changePercent);
      return {
        gainers: sorted.slice(0, 5),
        losers: sorted.slice(-5).reverse(),
      };
    },
    staleTime: 60_000,
  });
}

export function useNews(limit?: number) {
  return useQuery({
    queryKey: ['news', limit],
    queryFn: async (): Promise<NewsArticle[]> => {
      const sorted = [...NEWS_ARTICLES].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      );
      return limit ? sorted.slice(0, limit) : sorted;
    },
    staleTime: 60_000,
  });
}

export function useNewsByTicker(ticker: string) {
  return useQuery({
    queryKey: ['news-by-ticker', ticker],
    queryFn: async (): Promise<NewsArticle[]> =>
      NEWS_ARTICLES.filter((n) => n.tickers.includes(ticker)),
    enabled: !!ticker,
  });
}

export function useRiskMetrics() {
  return useQuery({
    queryKey: ['risk-metrics'],
    queryFn: async (): Promise<RiskMetric[]> => RISK_METRICS,
    staleTime: 60_000,
  });
}

export function useRiskExposures() {
  return useQuery({
    queryKey: ['risk-exposures'],
    queryFn: async (): Promise<RiskExposure[]> => RISK_EXPOSURES,
    staleTime: 60_000,
  });
}

export function useInvestmentMemos() {
  return useQuery({
    queryKey: ['investment-memos'],
    queryFn: async (): Promise<InvestmentMemo[]> => INVESTMENT_MEMOS,
    staleTime: 60_000,
  });
}

export function useInvestmentMemo(id: string) {
  return useQuery({
    queryKey: ['investment-memo', id],
    queryFn: async (): Promise<InvestmentMemo | undefined> =>
      INVESTMENT_MEMOS.find((m) => m.id === id),
    enabled: !!id,
  });
}

export function useFinancialStatement(ticker: string, type: FinancialStatementType) {
  return useQuery({
    queryKey: ['financial-statement', ticker, type],
    queryFn: async (): Promise<FinancialStatement> => {
      if (type === 'income') return INCOME_STATEMENT;
      if (type === 'balance') return BALANCE_SHEET;
      return CASHFLOW_STATEMENT;
    },
    enabled: !!ticker,
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async (): Promise<AppNotification[]> => NOTIFICATIONS,
    staleTime: 30_000,
  });
}

export function useMarkNotificationRead() {
  return {
    mutate: (id: string) => id,
    mutateAsync: async (id: string) => id,
  };
}

export function useChatThreads() {
  return useQuery({
    queryKey: ['chat-threads'],
    queryFn: async (): Promise<ChatThread[]> => CHAT_THREADS,
    staleTime: 60_000,
  });
}
