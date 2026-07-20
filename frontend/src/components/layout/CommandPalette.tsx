import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUp, ArrowDown, CornerDownLeft, Building2, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/uiStore';
import { useCompanies } from '@/hooks/useData';
import { formatCurrency, formatPercent, getChangeColor } from '@/utils/format';

interface SearchResult {
  id: string;
  type: 'page' | 'company';
  label: string;
  subtitle?: string;
  path: string;
  meta?: string;
  changePercent?: number;
}

const PAGES = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Watchlist', path: '/watchlist' },
  { label: 'Search', path: '/search' },
  { label: 'AI Assistant', path: '/chat' },
  { label: 'News', path: '/news' },
  { label: 'Memos', path: '/memo' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Risk', path: '/risk' },
  { label: 'Settings', path: '/settings' },
  { label: 'Profile', path: '/profile' },
  { label: 'Notifications', path: '/notifications' },
];

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUIStore((s) => s.commandPaletteOpen);
  const setOpen = useUIStore((s) => s.setCommandPaletteOpen);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: companies } = useCompanies();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex( 0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.toLowerCase();
    const pageResults: SearchResult[] = PAGES.filter(
      (p) => !q || p.label.toLowerCase().includes(q),
    ).map((p) => ({
      id: `page-${p.path}`,
      type: 'page',
      label: p.label,
      path: p.path,
    }));

    const companyResults: SearchResult[] = (companies ?? [])
      .filter(
        (c) =>
          !q ||
          c.ticker.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q),
      )
      .slice(0, 8)
      .map((c) => ({
        id: `company-${c.ticker}`,
        type: 'company',
        label: c.ticker,
        subtitle: c.name,
        path: `/research/${c.ticker}`,
        meta: formatCurrency(c.price),
        changePercent: c.changePercent,
      }));

    return [...pageResults, ...companyResults];
  }, [query, companies]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const result = results[activeIndex];
        if (result) {
          navigate(result.path);
          setOpen(false);
        }
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, results, activeIndex, navigate, setOpen]);

  const pageResults = results.filter((r) => r.type === 'page');
  const companyResults = results.filter((r) => r.type === 'company');

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-32 z-50 w-full max-w-xl -translate-x-1/2 rounded-lg border border-border bg-popover p-0 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search pages and companies..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-xs text-muted-foreground">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No results found.
                </p>
              )}

              {pageResults.length > 0 && (
                <div className="mb-2">
                  <p className="px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Pages
                  </p>
                  {pageResults.map((result) => {
                    const idx = results.indexOf(result);
                    return (
                      <button
                        key={result.id}
                        onClick={() => {
                          navigate(result.path);
                          setOpen(false);
                        }}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm transition-colors',
                          idx === activeIndex ? 'bg-accent' : '',
                        )}
                      >
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>{result.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {companyResults.length > 0 && (
                <div>
                  <p className="px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Companies
                  </p>
                  {companyResults.map((result) => {
                    const idx = results.indexOf(result);
                    return (
                      <button
                        key={result.id}
                        onClick={() => {
                          navigate(result.path);
                          setOpen(false);
                        }}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm transition-colors',
                          idx === activeIndex ? 'bg-accent' : '',
                        )}
                      >
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <div className="flex flex-1 items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{result.label}</span>
                            <span className="text-xs text-muted-foreground">
                              {result.subtitle}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">
                              {result.meta}
                            </span>
                            {result.changePercent !== undefined && (
                              <span className={cn('text-xs font-medium', getChangeColor(result.changePercent))}>
                                {formatPercent(result.changePercent, true)}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-border px-4 py-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <ArrowUp className="h-3 w-3" />
                <ArrowDown className="h-3 w-3" />
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <CornerDownLeft className="h-3 w-3" />
                Select
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
