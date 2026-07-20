import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query';
import type {
  AppNotification,
  ChatThread,
  Company,
  FinancialStatement,
  FinancialStatementType,
  Holding,
  InvestmentMemo,
  NewsArticle,
  PricePoint,
  RiskExposure,
  RiskMetric,
  Sector,
  WatchlistEntry,
} from '@/types';
import {
  BALANCE_SHEET,
  CASHFLOW_STATEMENT,
  CHAT_THREADS,
  COMPANIES,
  HOLDINGS,
  INCOME_STATEMENT,
  INVESTMENT_MEMOS,
  NEWS_ARTICLES,
  NOTIFICATIONS,
  PORTFOLIO_ALLOCATIONS,
  PORTFOLIO_HISTORY,
  PORTFOLIO_SUMMARY,
  RISK_EXPOSURES,
  RISK_METRICS,
  WATCHLIST,
  getPriceHistory,
} from '@/services/mockData';
import { sleep } from '@/utils/format';

const STALE_TIME = 5 * 60 * 1000;
const LATENCY = 350;

async function withLatency<T>(value: T, ms = LATENCY): Promise<T> {
  await sleep(ms);
  return value;
}

export function useCompanies() {
  return useQuery<Company[]>({
    queryKey: ['companies'],
    queryFn: () => withLatency(COMPANIES),
    staleTime: STALE_TIME,
  });
}

export function useCompany(ticker: string) {
  return useQuery<Company | undefined>({
    queryKey: ['company', ticker],
    queryFn: () => {
      const company = COMPANIES.find((c) => c.ticker === ticker);
      return withLatency(company);
    },
    enabled: !!ticker,
    staleTime: STALE_TIME,
  });
}

export function useHoldings() {
  return useQuery<Holding[]>({
    queryKey: ['holdings'],
    queryFn: () => withLatency(HOLDINGS),
    staleTime: STALE_TIME,
  });
}

export function usePortfolioSummary() {
  return useQuery({
    queryKey: ['portfolio-summary'],
    queryFn: () => withLatency(PORTFOLIO_SUMMARY),
    staleTime: STALE_TIME,
  });
}

export function usePortfolioAllocations() {
  return useQuery({
    queryKey: ['portfolio-allocations'],
    queryFn: () => withLatency(PORTFOLIO_ALLOCATIONS),
    staleTime: STALE_TIME,
  });
}

export function usePortfolioHistory() {
  return useQuery<PricePoint[]>({
    queryKey: ['portfolio-history'],
    queryFn: () => withLatency(PORTFOLIO_HISTORY),
    staleTime: STALE_TIME,
  });
}

export function usePriceHistory(ticker: string) {
  return useQuery<PricePoint[]>({
    queryKey: ['price-history', ticker],
    queryFn: () => withLatency(getPriceHistory(ticker, '1M')),
    enabled: !!ticker,
    staleTime: STALE_TIME,
  });
}

export function useWatchlist() {
  return useQuery<WatchlistEntry[]>({
    queryKey: ['watchlist'],
    queryFn: () => withLatency(WATCHLIST),
    staleTime: STALE_TIME,
  });
}

export function useAddToWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (entry: WatchlistEntry) => withLatency(entry, 300),
    onMutate: async (entry) => {
      await queryClient.cancelQueries({ queryKey: ['watchlist'] });
      const previous = queryClient.getQueryData<WatchlistEntry[]>(['watchlist']);
      queryClient.setQueryData<WatchlistEntry[]>(['watchlist'], (old) => {
        if (!old) return [entry];
        if (old.some((w) => w.ticker === entry.ticker)) return old;
        return [...old, entry];
      });
      return { previous };
    },
    onError: (_err, _entry, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['watchlist'], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useRemoveFromWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (ticker: string) => withLatency(ticker, 300),
    onMutate: async (ticker) => {
      await queryClient.cancelQueries({ queryKey: ['watchlist'] });
      const previous = queryClient.getQueryData<WatchlistEntry[]>(['watchlist']);
      queryClient.setQueryData<WatchlistEntry[]>(['watchlist'], (old) =>
        old ? old.filter((w) => w.ticker !== ticker) : old,
      );
      return { previous };
    },
    onError: (_err, _ticker, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['watchlist'], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useNews() {
  return useQuery<NewsArticle[]>({
    queryKey: ['news'],
    queryFn: () => withLatency(NEWS_ARTICLES),
    staleTime: STALE_TIME,
  });
}

export function useNewsByTicker(ticker: string) {
  return useQuery<NewsArticle[]>({
    queryKey: ['news', ticker],
    queryFn: () => {
      const filtered = NEWS_ARTICLES.filter((a) => a.tickers.includes(ticker));
      return withLatency(filtered);
    },
    enabled: !!ticker,
    staleTime: STALE_TIME,
  });
}

export function useRiskMetrics() {
  return useQuery<RiskMetric[]>({
    queryKey: ['risk-metrics'],
    queryFn: () => withLatency(RISK_METRICS),
    staleTime: STALE_TIME,
  });
}

export function useRiskExposures() {
  return useQuery<RiskExposure[]>({
    queryKey: ['risk-exposures'],
    queryFn: () => withLatency(RISK_EXPOSURES),
    staleTime: STALE_TIME,
  });
}

export function useNotifications() {
  return useQuery<AppNotification[]>({
    queryKey: ['notifications'],
    queryFn: () => withLatency(NOTIFICATIONS),
    staleTime: STALE_TIME,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => withLatency(id, 300),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['notifications'] });
      const previous = queryClient.getQueryData<AppNotification[]>(['notifications']);
      queryClient.setQueryData<AppNotification[]>(['notifications'], (old) =>
        old
          ? old.map((n) => (n.id === id ? { ...n, read: true } : n))
          : old,
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['notifications'], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useInvestmentMemos() {
  return useQuery<InvestmentMemo[]>({
    queryKey: ['investment-memos'],
    queryFn: () => withLatency(INVESTMENT_MEMOS),
    staleTime: STALE_TIME,
  });
}

export function useFinancialStatement(
  ticker: string,
  type: FinancialStatementType,
) {
  return useQuery<FinancialStatement>({
    queryKey: ['financial-statement', ticker, type],
    queryFn: () => {
      const statement =
        type === 'income'
          ? INCOME_STATEMENT
          : type === 'balance'
            ? BALANCE_SHEET
            : CASHFLOW_STATEMENT;
      return withLatency(statement);
    },
    enabled: !!ticker,
    staleTime: STALE_TIME,
  });
}

export function useChatThreads() {
  return useQuery<ChatThread[]>({
    queryKey: ['chat-threads'],
    queryFn: () => withLatency(CHAT_THREADS),
    staleTime: STALE_TIME,
  });
}

export function useCompanySearch(query: string, sector?: Sector) {
  return useQuery<Company[]>({
    queryKey: ['company-search', query, sector],
    queryFn: () => {
      const lower = query.toLowerCase().trim();
      const filtered = COMPANIES.filter((c) => {
        const matchesQuery =
          !lower ||
          c.ticker.toLowerCase().includes(lower) ||
          c.name.toLowerCase().includes(lower);
        const matchesSector = !sector || c.sector === sector;
        return matchesQuery && matchesSector;
      });
      return withLatency(filtered, 400);
    },
    placeholderData: keepPreviousData,
    staleTime: STALE_TIME,
  });
}

export function useTopMovers() {
  return useQuery<Company[]>({
    queryKey: ['top-movers'],
    queryFn: () => {
      const sorted = [...COMPANIES].sort(
        (a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent),
      );
      return withLatency(sorted.slice(0, 10), 400);
    },
    staleTime: STALE_TIME,
  });
}
