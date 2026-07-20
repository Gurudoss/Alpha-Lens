import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initAuthFromStorage } from '@/store/authStore';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { PublicOnlyRoute, ProtectedRoute } from '@/components/auth/RouteGuards';
import { FullPageLoader } from '@/components/shared/FullPageLoader';
import { Toaster } from '@/components/ui/toaster';

const LoginPage = lazy(() => import('@/pages/LoginPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const SearchPage = lazy(() => import('@/pages/SearchPage'));
const WatchlistPage = lazy(() => import('@/pages/WatchlistPage'));
const ChatPage = lazy(() => import('@/pages/ChatPage'));
const ResearchPage = lazy(() => import('@/pages/ResearchPage'));
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage'));
const RiskPage = lazy(() => import('@/pages/RiskPage'));
const NewsPage = lazy(() => import('@/pages/NewsPage'));
const MemoPage = lazy(() => import('@/pages/MemoPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const NotificationsPage = lazy(() => import('@/pages/NotificationsPage'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 60_000,
    },
  },
});

export default function App() {
  useEffect(() => {
    initAuthFromStorage();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense fallback={<FullPageLoader />}>
          <Routes>
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <LoginPage />
                </PublicOnlyRoute>
              }
            />
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/research/:ticker" element={<ResearchPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/risk" element={<RiskPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/memo" element={<MemoPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
            </Route>
            <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} />
          </Routes>
        </Suspense>
        <Toaster />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
