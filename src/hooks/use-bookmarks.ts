"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBookmark, deleteBookmark, getBookmarks } from "@/lib/api/bookmarks";
import { queryKeys } from "@/lib/query/keys";
import { useAuthStore } from "@/stores/auth-store";

export function useBookmarks() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: queryKeys.bookmarks(),
    queryFn: getBookmarks,
    enabled: hasHydrated && isAuthenticated
  });
}

export function useCreateBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBookmark,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.bookmarks() });
      await queryClient.invalidateQueries({ queryKey: ["certifications"] });
    }
  });
}

export function useDeleteBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBookmark,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.bookmarks() });
      await queryClient.invalidateQueries({ queryKey: ["certifications"] });
    }
  });
}
