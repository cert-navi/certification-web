import { ApiItemResponse, ApiListResponse, DeletedRoadmap, SavedRoadmap, SavedRoadmapStep } from "@/types/api";
import { apiDelete, apiGet, apiPost } from "@/lib/api/client";

export type RoadmapStepPayload = Omit<SavedRoadmapStep, "id">;

export type RoadmapPayload = Pick<
  SavedRoadmap,
  "title" | "summary" | "major" | "targetJob" | "experienceLevel" | "availablePeriod" | "notes"
> & {
  steps: RoadmapStepPayload[];
};

export function getRoadmaps() {
  return apiGet<ApiListResponse<SavedRoadmap>>("/users/me/roadmaps");
}

export function getRoadmapDetail(roadmapId: string) {
  return apiGet<ApiItemResponse<SavedRoadmap>>(`/users/me/roadmaps/${roadmapId}`);
}

export function createRoadmap(payload: RoadmapPayload) {
  return apiPost<ApiItemResponse<SavedRoadmap>>("/users/me/roadmaps", payload);
}

export function deleteRoadmap(roadmapId: string) {
  return apiDelete<ApiItemResponse<DeletedRoadmap>>(`/users/me/roadmaps/${roadmapId}`);
}
