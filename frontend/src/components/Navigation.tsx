import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { useRouter, type Route } from '@/lib/router';
import { useAuth } from '@/lib/auth';

export function Navigation() {
  const { route, navigate } = useRouter();
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const navItems: { label: string; route: Route }[] = [
    { label: 'Research', route: { name: 'dashboard' } },
    { label: 'History', route: { name: 'history' } },
    { label: 'Watchlist', route: { name: 'watchlist' } },
  ];

  const isActive = (r: Route) => route.name === r.name;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-ink-50/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <button onClick={() => navigate({ name: 'dashboard' })} className="transition-opacity hover:opacity-80">
          <Logo size="sm" />
        </button>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(item.route)
                  ? 'bg-ink-900 text-white'
                  : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="relative ml-2" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-1.5 rounded-lg p-1.5 text-ink-600 transition-colors hover:bg-ink-100"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold text-white">
                {user?.email?.[0]?.toUpperCase() ?? 'U'}
              </div>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-ink-200 bg-white p-1.5 shadow-lift animate-scale-in">
                <div className="px-3 py-2 border-b border-ink-100">
                  <p className="text-xs text-ink-500">Signed in as</p>
                  <p className="truncate text-sm font-medium text-ink-900">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    signOut();
                    navigate({ name: 'landing' });
                  }}
                  className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-ink-700 transition-colors hover:bg-ink-100"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
