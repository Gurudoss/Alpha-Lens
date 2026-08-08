import { useState, useEffect } from 'react';
import { Plus, X, ChevronRight, ArrowRight, RefreshCw } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { getChangeSummary } from '@/lib/research';

interface WatchlistItem {
  id: string;
  company_name: string;
  company_ticker: string | null;
  last_change_summary: string | null;
  last_updated_at: string;
  created_at: string;
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    if (hours < 1) return 'Just now';
    if (hours < 2) return '1h ago';
    return `${hours}h ago`;
  }
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function WatchlistPage() {
  const { navigate } = useRouter();
  const { user } = useAuth();
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('watchlist')
        .select('id, company_name, company_ticker, last_change_summary, last_updated_at, created_at')
        .eq('user_id', user.id)
        .order('last_updated_at', { ascending: false });
      setItems(data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !user) return;
    setAdding(true);
    const { data } = await supabase
      .from('watchlist')
      .insert({
        user_id: user.id,
        company_name: newCompany.trim(),
        last_change_summary: getChangeSummary(newCompany.trim()),
      })
      .select('id, company_name, company_ticker, last_change_summary, last_updated_at, created_at')
      .single();
    if (data) {
      setItems([data, ...items]);
      setNewCompany('');
      setShowAdd(false);
    }
    setAdding(false);
  };

  const handleRemove = async (id: string) => {
    await supabase.from('watchlist').delete().eq('id', id);
    setItems(items.filter((i) => i.id !== id));
  };

  const handleRefresh = async (id: string, companyName: string) => {
    await supabase
      .from('watchlist')
      .update({ last_updated_at: new Date().toISOString(), last_change_summary: getChangeSummary(companyName) })
      .eq('id', id);
    setItems(items.map((i) =>
      i.id === id
        ? { ...i, last_updated_at: new Date().toISOString(), last_change_summary: getChangeSummary(companyName) }
        : i
    ));
  };

  return (
    <div className="min-h-screen bg-ink-50">
      <Navigation />

      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900">My Watchlist</h1>
            <p className="mt-2 text-sm text-ink-500">Companies you're following with recent updates.</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1.5 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-ink-800"
            >
              <Plus className="h-4 w-4" />
              Add company
            </button>
          )}
        </div>

        {/* Add form */}
        {showAdd && (
          <form onSubmit={handleAdd} className="mt-6 flex gap-2 animate-fade-up">
            <input
              type="text"
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Company name..."
              autoFocus
              className="input-field"
            />
            <button
              type="submit"
              disabled={adding || !newCompany.trim()}
              className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-brand-700 disabled:opacity-50"
            >
              {adding ? 'Adding...' : 'Add'}
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-xl border border-ink-200 bg-white px-3 py-3 text-ink-500 transition-colors hover:bg-ink-50"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* Content */}
        {loading ? (
          <div className="mt-8 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 animate-pulse-soft rounded-xl bg-ink-100" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
            <p className="font-serif text-xl font-semibold text-ink-900">Build your watchlist</p>
            <p className="mt-2 text-sm text-ink-500">Save companies you want to follow.</p>
            <button
              onClick={() => setShowAdd(true)}
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-ink-800"
            >
              <Plus className="h-4 w-4" />
              Add your first company
            </button>
          </div>
        ) : (
          <>
            {/* What's Changed section */}
            <div className="mt-8 animate-fade-up">
              <h2 className="section-label mb-3">What's Changed?</h2>
              <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
                {items.map((item, i) => (
                  <div
                    key={item.id}
                    className={`group flex items-center justify-between px-5 py-4 ${
                      i > 0 ? 'border-t border-ink-100' : ''
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate({ name: 'report', company: item.company_name })}
                          className="text-sm font-medium text-ink-900 hover:underline"
                        >
                          {item.company_name}
                        </button>
                        {item.company_ticker && (
                          <span className="text-xs text-ink-400">{item.company_ticker}</span>
                        )}
                      </div>
                      {item.last_change_summary && (
                        <p className="mt-0.5 text-xs text-ink-500">{item.last_change_summary}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-ink-400">Updated {timeAgo(item.last_updated_at)}</span>
                      <button
                        onClick={() => handleRefresh(item.id, item.company_name)}
                        className="text-ink-300 transition-colors hover:text-brand-500"
                        title="Check for updates"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-ink-300 transition-colors hover:text-error-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Watchlist grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate({ name: 'report', company: item.company_name })}
                  className="group flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3 text-left transition-all hover:border-ink-300 hover:shadow-soft"
                >
                  <div>
                    <p className="text-sm font-medium text-ink-900">{item.company_name}</p>
                    <p className="mt-0.5 text-xs text-ink-400">Updated {timeAgo(item.last_updated_at)}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-ink-300 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-500" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
