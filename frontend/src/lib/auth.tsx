import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  getApiBaseUrl,
  login as loginRequest,
  logout as logoutRequest,
  refresh as refreshRequest,
  signup as signupRequest,
  type AuthUser,
} from '@/lib/api';

interface AuthContextValue {
  session: null;
  user: AuthUser | null;
  loading: boolean;
  accessToken: string | null;
  signOut: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, confirmPassword: string) => Promise<void>;
  authenticatedFetch: (input: string, init?: RequestInit) => Promise<Response>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  loading: false,
  accessToken: null,
  signOut: async () => {},
  signIn: async () => {},
  signUp: async () => {},
  authenticatedFetch: async () => new Response(null, { status: 500 }),
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const refreshInFlightRef = useRef<Promise<string | null> | null>(null);

  const clearAuthState = useCallback(() => {
    setUser(null);
    setAccessToken(null);
  }, []);

  const tryRefresh = useCallback(async (): Promise<string | null> => {
    if (refreshInFlightRef.current) {
      return refreshInFlightRef.current;
    }

    refreshInFlightRef.current = (async () => {
      try {
        const response = await refreshRequest();
        setUser(response.user);
        setAccessToken(response.accessToken);
        return response.accessToken;
      } catch {
        clearAuthState();
        return null;
      } finally {
        refreshInFlightRef.current = null;
      }
    })();

    return refreshInFlightRef.current;
  }, [clearAuthState]);

  useEffect(() => {
    const bootstrapAuth = async () => {
      await tryRefresh();
      setLoading(false);
    };

    bootstrapAuth();
  }, [tryRefresh]);

  const signIn = async (email: string, password: string) => {
    const response = await loginRequest({ email, password });
    setUser(response.user);
    setAccessToken(response.accessToken);
  };

  const signUp = async (email: string, password: string, confirmPassword: string) => {
    await signupRequest({ email, password, confirmPassword });
  };

  const signOut = async () => {
    try {
      await logoutRequest();
    } finally {
      clearAuthState();
    }
  };

  const authenticatedFetch = useCallback(
    async (input: string, init: RequestInit = {}) => {
      const makeRequest = async (token: string | null) => {
        const nextHeaders = new Headers(init.headers ?? {});
        if (token) {
          nextHeaders.set('Authorization', `Bearer ${token}`);
        }

        return fetch(`${getApiBaseUrl()}${input}`, {
          ...init,
          headers: nextHeaders,
          credentials: 'include',
        });
      };

      let response = await makeRequest(accessToken);
      if (response.status !== 401) {
        return response;
      }

      const refreshedToken = await tryRefresh();
      if (!refreshedToken) {
        return response;
      }

      response = await makeRequest(refreshedToken);
      return response;
    },
    [accessToken, tryRefresh]
  );

  const value = useMemo(
    () => ({
      session: null,
      user,
      loading,
      accessToken,
      signOut,
      signIn,
      signUp,
      authenticatedFetch,
    }),
    [accessToken, authenticatedFetch, loading, signIn, signOut, signUp, user]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}