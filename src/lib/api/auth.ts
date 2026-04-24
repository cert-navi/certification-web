import { ApiItemResponse, AuthSession, AuthUser } from "@/types/api";
import { apiGet, apiPost } from "@/lib/api/client";

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends AuthCredentials {
  displayName?: string;
}

export function register(payload: RegisterPayload) {
  return apiPost<ApiItemResponse<AuthSession>>("/auth/register", payload);
}

export function login(payload: AuthCredentials) {
  return apiPost<ApiItemResponse<AuthSession>>("/auth/login", payload);
}

export function me() {
  return apiGet<ApiItemResponse<{ user: AuthUser }>>("/auth/me");
}

export function logout() {
  return apiPost<ApiItemResponse<{ success: boolean }>>("/auth/logout");
}
