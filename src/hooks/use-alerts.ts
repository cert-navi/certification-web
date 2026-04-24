"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createAlert, deleteAlert, getAlerts, updateAlert, AlertPayload, AlertUpdatePayload } from "@/lib/api/alerts";
import { queryKeys } from "@/lib/query/keys";
import { useAuthStore } from "@/stores/auth-store";

export function useAlerts() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: queryKeys.alerts(),
    queryFn: getAlerts,
    enabled: hasHydrated && isAuthenticated
  });
}

export function useCreateAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AlertPayload) => createAlert(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.alerts() });
    }
  });
}

export function useUpdateAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ alertId, payload }: { alertId: string; payload: AlertUpdatePayload }) => updateAlert(alertId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.alerts() });
    }
  });
}

export function useDeleteAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAlert,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.alerts() });
    }
  });
}
