"use client";

import { create } from "zustand";
import { AuthSession, AuthUser } from "@/types/api";
import { clearStoredAccessToken, getStoredAccessToken, setStoredAccessToken } from "@/lib/auth/token-storage";

interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  hydrateAuth: () => void;
  setSession: (session: AuthSession) => void;
  setUser: (user: AuthUser | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  hasHydrated: false,
  hydrateAuth: () => {
    const accessToken = getStoredAccessToken();

    set({
      accessToken,
      isAuthenticated: Boolean(accessToken),
      hasHydrated: true
    });
  },
  setSession: (session) => {
    setStoredAccessToken(session.accessToken);
    set({
      accessToken: session.accessToken,
      user: session.user,
      isAuthenticated: true,
      hasHydrated: true
    });
  },
  setUser: (user) => set({ user, isAuthenticated: Boolean(get().accessToken) }),
  logout: () => {
    clearStoredAccessToken();
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false,
      hasHydrated: true
    });
  }
}));
