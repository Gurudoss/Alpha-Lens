import { useState, useEffect } from 'react';
import { Search, Trash2, ArrowRight, ChevronRight } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';

interface HistoryItem {
  id: string;
  company_name: string;
  created_at: string;
}

function getDateGroup(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function HistoryPage() {
  const { navigate } = useRouter();
  const { user } = useAuth();
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [filtered, setFiltered] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('research_reports')
        .select('id, company_name, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setItems(data ?? []);
      setFiltered(data ?? []);
      setLoading(false);
    })();
  }, [user]);

  useEffect(() => {
    if (!query.trim()) {
      setFiltered(items);
      return;
    }
    const q = query.toLowerCase();
    setFiltered(items.filter((i) => i.company_name.toLowerCase().includes(q)));
  }, [query, items]);

  const handleDelete = async (id: string) => {
    await supabase.from('research_reports').delete().eq('id', id);
    setItems(items.filter((i) => i.id !== id));
    setConfirmDelete(null);
  };

  // Group by date
  const groups: Record<string, HistoryItem[]> = {};
  filtered.forEach((item) => {
    const group = getDateGroup(item.created_at);
    if (!groups[group]) groups[group] = [];
    groups[group].push(item);
  });

  return (
    <div className="min-h-screen bg-ink-50">
      <Navigation />

      <div className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900">Research History</h1>
        <p className="mt-2 text-sm text-ink-500">All companies you've researched, grouped by date.</p>

        {/* Search */}
        <div className="relative mt-6">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search history..."
            className="input-field pl-11"
          />
        </div>

        {/* Content */}
        {loading ? (
          <div className="mt-8 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 animate-pulse-soft rounded-xl bg-ink-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
            <p className="font-serif text-xl font-semibold text-ink-900">Your research starts here.</p>
            <p className="mt-2 text-sm text-ink-500">
              Search a company to generate your first research report.
            </p>
            <button
              onClick={() => navigate({ name: 'dashboard' })}
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-ink-800"
            >
              Research a company
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-8 animate-fade-up">
            {Object.entries(groups).map(([group, groupItems]) => (
              <div key={group}>
                <p className="section-label mb-2">{group}</p>
                <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
                  {groupItems.map((item, i) => (
                    <div
                      key={item.id}
                      className={`group flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-ink-50 ${
                        i > 0 ? 'border-t border-ink-100' : ''
                      }`}
                    >
                      <button
                        onClick={() => navigate({ name: 'report', company: item.company_name, reportId: item.id })}
                        className="flex flex-1 items-center justify-between text-left"
                      >
                        <span className="text-sm font-medium text-ink-900">{item.company_name}</span>
                        <ChevronRight className="h-4 w-4 text-ink-300 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-500" />
                      </button>
                      {confirmDelete === item.id ? (
                        <div className="ml-3 flex items-center gap-2">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="rounded-md bg-error-500 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-error-600"
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setConfirmDelete(null)}
                            className="rounded-md border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-50"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDelete(item.id)}
                          className="ml-3 text-ink-300 transition-colors hover:text-error-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
