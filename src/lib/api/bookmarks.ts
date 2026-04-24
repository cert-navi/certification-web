import { ApiItemResponse, ApiListResponse, Bookmark, DeletedBookmark } from "@/types/api";
import { apiDelete, apiGet, apiPost } from "@/lib/api/client";

export function getBookmarks() {
  return apiGet<ApiListResponse<Bookmark>>("/users/me/bookmarks");
}

export function createBookmark(certificationId: string) {
  return apiPost<ApiItemResponse<Bookmark>>("/users/me/bookmarks", { certificationId });
}

export function deleteBookmark(certificationId: string) {
  return apiDelete<ApiItemResponse<DeletedBookmark>>(`/users/me/bookmarks/${certificationId}`);
}
