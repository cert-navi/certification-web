"use client";

import { create } from "zustand";
import { AuthSession, AuthUser } from "@/types/api";
import { clearStoredAccessToken, getStoredAccessToken, setStoredAccessToken } from "@/lib/auth/token-storage";

interface AuthState {
  accessToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (session: AuthSession) => void;
  setUser: (user: AuthUser | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: getStoredAccessToken(),
  user: null,
  isAuthenticated: Boolean(getStoredAccessToken()),
  setSession: (session) => {
    setStoredAccessToken(session.accessToken);
    set({
      accessToken: session.accessToken,
      user: session.user,
      isAuthenticated: true
    });
  },
  setUser: (user) => set({ user, isAuthenticated: Boolean(getStoredAccessToken()) }),
  logout: () => {
    clearStoredAccessToken();
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false
    });
  }
}));
