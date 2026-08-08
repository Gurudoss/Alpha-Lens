import { useState, useEffect } from 'react';
import { Search, ArrowRight, Clock } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';

interface RecentReport {
  id: string;
  company_name: string;
  created_at: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function DashboardPage() {
  const { navigate } = useRouter();
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [recents, setRecents] = useState<RecentReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('research_reports')
        .select('id, company_name, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(6);
      setRecents(data ?? []);
      setLoading(false);
    })();
  }, [user]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate({ name: 'research', company: query.trim() });
  };

  return (
    <div className="min-h-screen bg-ink-50">
      <Navigation />

      <div className="mx-auto max-w-3xl px-5 py-16">
        {/* Search */}
        <div className="text-center animate-fade-up">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            What are you researching?
          </h1>
          <p className="mt-3 text-base text-ink-500">
            Search any public company to generate a complete AI research report.
          </p>

          <form onSubmit={handleSearch} className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a company..."
                autoFocus
                className="w-full rounded-2xl border border-ink-200 bg-white py-4 pl-12 pr-36 text-lg text-ink-900 placeholder-ink-400 shadow-soft transition-all focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100"
              />
              <button
                type="submit"
                disabled={!query.trim()}
                className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Research Company
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Quick suggestions */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-ink-400">Try:</span>
              {['Apple', 'NVIDIA', 'Tesla', 'Microsoft'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setQuery(c);
                    navigate({ name: 'research', company: c });
                  }}
                  className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  {c}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Recent Research */}
        <div className="mt-16 animate-fade-up">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-ink-500" />
            <h2 className="section-label">Recent Research</h2>
          </div>

          {loading ? (
            <div className="mt-4 space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 animate-pulse-soft rounded-xl bg-ink-100" />
              ))}
            </div>
          ) : recents.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-10 text-center">
              <p className="text-sm font-medium text-ink-700">Your research starts here.</p>
              <p className="mt-1 text-sm text-ink-400">
                Search a company above to generate your first research report.
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
              {recents.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => navigate({ name: 'report', company: r.company_name, reportId: r.id })}
                  className={`flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-ink-50 ${
                    i > 0 ? 'border-t border-ink-100' : ''
                  }`}
                >
                  <span className="text-sm font-medium text-ink-900">{r.company_name}</span>
                  <span className="text-xs text-ink-400">{formatDate(r.created_at)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
