import { create } from 'zustand';
import type { AuthSession, LoginCredentials, User } from '@/types';
import {
  SESSION_DURATION_MS,
  SESSION_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
  REFRESH_TOKEN_STORAGE_KEY,
} from '@/constants';
import { sleep } from '@/utils/format';

export const DEMO_USER: User = {
  id: 'usr_001',
  email: 'analyst@alphalens.io',
  firstName: 'Sarah',
  lastName: 'Chen',
  role: 'portfolio_manager',
  initials: 'SC',
  organization: 'AlphaLens Capital',
  lastLogin: new Date().toISOString(),
};

interface AuthState {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  refreshSession: () => void;
}

function generateToken(): string {
  return `al_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

function createSession(user: User): AuthSession {
  return {
    accessToken: generateToken(),
    refreshToken: generateToken(),
    expiresAt: Date.now() + SESSION_DURATION_MS,
    user,
  };
}

function persistSession(session: AuthSession, remember: boolean): void {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  localStorage.setItem(TOKEN_STORAGE_KEY, session.accessToken);
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, session.refreshToken);
}

function clearStoredSession(): void {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  session: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async ({ email, password, rememberMe = false }: LoginCredentials) => {
    set({ isLoading: true, error: null });
    await sleep(800);

    if (!email || !password) {
      set({ isLoading: false, error: 'Email and password are required.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      set({ isLoading: false, error: 'Please enter a valid email address.' });
      return;
    }

    if (password.length < 4) {
      set({ isLoading: false, error: 'Password must be at least 4 characters.' });
      return;
    }

    const user: User = {
      ...DEMO_USER,
      email,
      lastLogin: new Date().toISOString(),
    };

    const session = createSession(user);
    persistSession(session, rememberMe);

    set({
      user,
      session,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  },

  logout: () => {
    clearStoredSession();
    set({ user: null, session: null, isAuthenticated: false, error: null });
  },

  clearError: () => set({ error: null }),

  refreshSession: () => {
    const current = get().session;
    if (!current) return;
    const updated: AuthSession = {
      ...current,
      expiresAt: Date.now() + SESSION_DURATION_MS,
    };
    const raw = localStorage.getItem(SESSION_STORAGE_KEY) ?? sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const storage = localStorage.getItem(SESSION_STORAGE_KEY) ? localStorage : sessionStorage;
      storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated));
    }
    set({ session: updated });
  },
}));

export function initAuthFromStorage(): void {
  const raw =
    localStorage.getItem(SESSION_STORAGE_KEY) ?? sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (!raw) return;

  try {
    const session: AuthSession = JSON.parse(raw);
    if (session.expiresAt <= Date.now()) {
      clearStoredSession();
      return;
    }
    useAuthStore.setState({
      user: session.user,
      session,
      isAuthenticated: true,
    });
  } catch {
    clearStoredSession();
  }
}
