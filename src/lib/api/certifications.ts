import { ApiItemResponse, ApiListResponse, CertificationDetail, CertificationSummary, DifficultyLevel, QualificationType } from "@/types/api";
import { apiGet } from "@/lib/api/client";

export interface CertificationListParams {
  q?: string;
  qualificationType?: QualificationType;
  field?: string;
  degreeOfDifficulty?: DifficultyLevel;
  sort?: "relevance" | "popular" | "latest_schedule" | "alphabetical";
  page?: number;
  size?: number;
}

export function getCertifications(params?: CertificationListParams) {
  return apiGet<ApiListResponse<CertificationSummary>>("/certifications", params);
}

export function getCertificationDetail(id: string) {
  return apiGet<ApiItemResponse<CertificationDetail>>(`/certifications/${id}`);
}
