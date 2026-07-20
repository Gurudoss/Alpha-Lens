import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

export function useSessionManager() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const refreshSession = useAuthStore((s) => s.refreshSession);

  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      refreshSession();
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [isAuthenticated, refreshSession]);
}
