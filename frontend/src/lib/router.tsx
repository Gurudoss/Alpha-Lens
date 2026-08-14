import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Route =
  | { name: 'landing' }
  | { name: 'login' }
  | { name: 'signup' }
  | { name: 'dashboard' }
  | { name: 'research'; company?: string }
  | { name: 'report'; company: string; reportId?: string }
  | { name: 'history' }
  | { name: 'watchlist' }
  | { name: 'reset-password'; token: string };

interface RouterContextValue {
  route: Route;
  navigate: (route: Route) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: { name: 'landing' },
  navigate: () => {},
});

function getRouteFromUrl(): Route {
  const pathname = window.location.pathname;

  if (pathname === '/reset-password') {
    const token = new URLSearchParams(window.location.search).get('token');

    if (token) {
      return {
        name: 'reset-password',
        token,
      };
    }
  }

  return { name: 'landing' };
}

function getPathFromRoute(route: Route): string {
  switch (route.name) {
    case 'landing':
      return '/';

    case 'login':
      return '/login';

    case 'signup':
      return '/signup';

    case 'dashboard':
      return '/dashboard';

    case 'research':
      return '/research';

    case 'report':
      return '/report';

    case 'history':
      return '/history';

    case 'watchlist':
      return '/watchlist';

    default:
      return '/';
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => getRouteFromUrl());

  const navigate = (r: Route) => {
    setRoute(r);

    const path = getPathFromRoute(r);
    window.history.pushState({}, '', path);

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    const onPop = () => {
      setRoute(getRouteFromUrl());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', onPop);

    return () => {
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export type { Route };