"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile, ProfileUpdatePayload, updateProfile } from "@/lib/api/profile";
import { queryKeys } from "@/lib/query/keys";

export function useProfile() {
  return useQuery({
    queryKey: queryKeys.userProfile(),
    queryFn: getProfile
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ProfileUpdatePayload) => updateProfile(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.userProfile() });
    }
  });
}
