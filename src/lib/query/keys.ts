export const queryKeys = {
  certifications: (params?: Record<string, string | number | undefined>) => ["certifications", params] as const,
  certificationDetail: (id: string) => ["certification-detail", id] as const,
  certificationSchedules: (id: string, year?: number) => ["certification-schedules", id, year] as const,
  bookmarks: () => ["bookmarks"] as const,
  alerts: () => ["alerts"] as const,
  userProfile: () => ["user-profile"] as const,
  roadmap: (request: Record<string, unknown>) => ["roadmap", request] as const
};
