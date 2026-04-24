import { Alert, AlertChannel, AlertType, ApiItemResponse, ApiListResponse, DeletedAlert, LeadTimeUnit } from "@/types/api";
import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api/client";

export interface AlertPayload {
  certificationId: string;
  alertType: AlertType;
  channel: AlertChannel;
  leadTimeValue: number;
  leadTimeUnit: LeadTimeUnit;
  enabled?: boolean;
}

export type AlertUpdatePayload = Partial<Omit<AlertPayload, "certificationId">>;

export function getAlerts() {
  return apiGet<ApiListResponse<Alert>>("/users/me/alerts");
}

export function createAlert(payload: AlertPayload) {
  return apiPost<ApiItemResponse<Alert>>("/users/me/alerts", payload);
}

export function updateAlert(alertId: string, payload: AlertUpdatePayload) {
  return apiPatch<ApiItemResponse<Alert>>(`/users/me/alerts/${alertId}`, payload);
}

export function deleteAlert(alertId: string) {
  return apiDelete<ApiItemResponse<DeletedAlert>>(`/users/me/alerts/${alertId}`);
}
