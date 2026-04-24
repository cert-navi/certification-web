import { ApiItemResponse, UserProfile } from "@/types/api";
import { apiGet, apiPatch } from "@/lib/api/client";

export type ProfileUpdatePayload = Partial<
  Pick<UserProfile, "major" | "targetJob" | "region" | "alertEmail" | "webPushEnabled">
>;

export function getProfile() {
  return apiGet<ApiItemResponse<UserProfile>>("/users/me/profile");
}

export function updateProfile(payload: ProfileUpdatePayload) {
  return apiPatch<ApiItemResponse<UserProfile>>("/users/me/profile", payload);
}
