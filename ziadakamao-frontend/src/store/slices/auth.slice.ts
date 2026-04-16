import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/types/user.types';
import type { RootState } from '../index';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
};

// Hydrate from localStorage on client (called in Providers)
export function hydrateAuthFromStorage(): Partial<AuthState> {
  if (typeof window === 'undefined') return {};
  try {
    const user = JSON.parse(localStorage.getItem('zk-user') || 'null');
    const refreshToken = localStorage.getItem('zk-refresh-token');
    return { user, refreshToken, isAuthenticated: !!user };
  } catch {
    return {};
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth: (state, action: PayloadAction<Partial<AuthState>>) => {
      Object.assign(state, action.payload);
    },

    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken: string; refreshToken: string }>,
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = true;

      if (typeof window !== 'undefined') {
        localStorage.setItem('zk-refresh-token', refreshToken);
        localStorage.setItem('zk-user', JSON.stringify(user));
        document.cookie = 'zk-logged-in=1; path=/; max-age=604800';
      }
    },

    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },

    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      if (typeof window !== 'undefined') {
        localStorage.setItem('zk-user', JSON.stringify(action.payload));
      }
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('zk-refresh-token');
        localStorage.removeItem('zk-user');
        document.cookie = 'zk-logged-in=; Max-Age=0; path=/';
      }
    },
  },
});

export const { hydrateAuth, setCredentials, setAccessToken, setUser, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectSubscriptionTier = (state: RootState) => state.auth.user?.subscriptionTier;
