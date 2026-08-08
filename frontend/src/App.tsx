import { AuthProvider, useAuth } from '@/lib/auth';
import { RouterProvider, useRouter } from '@/lib/router';
import { LandingPage } from '@/pages/LandingPage';
import { SignupPage } from '@/pages/SignupPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ResearchLoadingPage } from '@/pages/ResearchLoadingPage';
import { ReportPage } from '@/pages/ReportPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { WatchlistPage } from '@/pages/WatchlistPage';

function AppRoutes() {
  const { route } = useRouter();
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-500" />
      </div>
    );
  }

  // Public routes
  if (route.name === 'landing') return <LandingPage />;
  if (route.name === 'login') return <LoginPage />;
  if (route.name === 'signup') return <SignupPage />;

  // Protected routes — redirect to login if not authenticated
  if (!session) {
    return <LoginPage />;
  }

  switch (route.name) {
    case 'dashboard':
      return <DashboardPage />;
    case 'research':
      return <ResearchLoadingPage company={route.company ?? ''} />;
    case 'report':
      return <ReportPage company={route.company} reportId={route.reportId} />;
    case 'history':
      return <HistoryPage />;
    case 'watchlist':
      return <WatchlistPage />;
    default:
      return <DashboardPage />;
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
