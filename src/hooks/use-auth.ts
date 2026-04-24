"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { login, logout, me, register, AuthCredentials, RegisterPayload } from "@/lib/api/auth";
import { queryKeys } from "@/lib/query/keys";
import { useAuthStore } from "@/stores/auth-store";

export function useMe() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const setUser = useAuthStore((state) => state.setUser);
  const logoutStore = useAuthStore((state) => state.logout);

  return useQuery({
    queryKey: queryKeys.authMe(),
    queryFn: async () => {
      const response = await me();
      setUser(response.item.user);
      return response;
    },
    enabled: hasHydrated && isAuthenticated,
    retry: false,
    throwOnError: false,
    meta: {
      onError: () => logoutStore()
    }
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (payload: AuthCredentials) => login(payload),
    onSuccess: async (response) => {
      setSession(response.item);
      await queryClient.invalidateQueries();
    }
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (payload: RegisterPayload) => register(payload),
    onSuccess: async (response) => {
      setSession(response.item);
      await queryClient.invalidateQueries();
    }
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const logoutStore = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: logout,
    onSettled: async () => {
      logoutStore();
      await queryClient.clear();
    }
  });
}
