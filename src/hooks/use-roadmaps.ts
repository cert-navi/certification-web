"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createRoadmap, deleteRoadmap, getRoadmapDetail, getRoadmaps, RoadmapPayload } from "@/lib/api/roadmaps";
import { queryKeys } from "@/lib/query/keys";
import { useAuthStore } from "@/stores/auth-store";

export function useRoadmaps() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: queryKeys.roadmaps(),
    queryFn: getRoadmaps,
    enabled: hasHydrated && isAuthenticated
  });
}

export function useRoadmapDetail(roadmapId: string) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  return useQuery({
    queryKey: queryKeys.roadmapDetail(roadmapId),
    queryFn: () => getRoadmapDetail(roadmapId),
    enabled: hasHydrated && isAuthenticated && Boolean(roadmapId)
  });
}

export function useCreateRoadmap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RoadmapPayload) => createRoadmap(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.roadmaps() });
    }
  });
}

export function useDeleteRoadmap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRoadmap,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.roadmaps() });
    }
  });
}
