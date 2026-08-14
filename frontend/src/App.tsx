import { useEffect } from 'react';
import { AuthProvider, useAuth } from '@/lib/auth';
import { RouterProvider, useRouter } from '@/lib/router';
import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { LandingPage } from '@/pages/LandingPage';
import { SignupPage } from '@/pages/SignupPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ResearchLoadingPage } from '@/pages/ResearchLoadingPage';
import { ReportPage } from '@/pages/ReportPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { WatchlistPage } from '@/pages/WatchlistPage';

function AppRoutes() {
  const { route, navigate } = useRouter();
  const { user, loading } = useAuth();

  const isProtectedRoute =
    route.name === 'dashboard' ||
    route.name === 'research' ||
    route.name === 'report' ||
    route.name === 'history' ||
    route.name === 'watchlist';

  useEffect(() => {
    if (loading) return;
    if (isProtectedRoute && !user) {
      navigate({ name: 'login' });
    }
  }, [isProtectedRoute, loading, navigate, user]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-500" />
      </div>
    );
  }

  if (isProtectedRoute && !user) {
    return <LoginPage />;
  }

  switch (route.name) {
    case 'landing':
      return <LandingPage />;

    case 'signup':
      return <SignupPage />;

    case 'login':
      return <LoginPage />;
    
    case 'reset-password':
      return <ResetPasswordPage token={route.token} />;

    case 'dashboard':
      return <DashboardPage />;

    case 'research':
      return <ResearchLoadingPage company={route.company ?? ''} />;

    case 'report':
      return (
        <ReportPage
          company={route.company}
          reportId={route.reportId}
        />
      );

    case 'history':
      return <HistoryPage />;

    case 'watchlist':
      return <WatchlistPage />;

    default:
      return <LandingPage />;
  }
}

function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </AuthProvider>
  );
}

export default App;