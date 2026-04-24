"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBookmark, deleteBookmark, getBookmarks } from "@/lib/api/bookmarks";
import { queryKeys } from "@/lib/query/keys";

export function useBookmarks() {
  return useQuery({
    queryKey: queryKeys.bookmarks(),
    queryFn: getBookmarks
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
