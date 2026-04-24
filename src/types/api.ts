export type QualificationType =
  | "national_technical"
  | "national_professional"
  | "private"
  | "accredited_private";

export type DifficultyLevel = "introductory" | "intermediate" | "advanced";
export type ScheduleStatus =
  | "scheduled"
  | "application_open"
  | "closed"
  | "completed"
  | "postponed"
  | "canceled";

export interface ScheduleSummary {
  roundLabel: string;
  applicationStartAt?: string;
  applicationEndAt?: string;
  examStartAt?: string;
  resultAnnounceAt?: string;
}

export interface CertificationSummary {
  id: string;
  name: string;
  qualificationType: QualificationType;
  qualificationTypeLabel: string;
  field?: string;
  issuer?: string;
  difficulty?: DifficultyLevel;
  difficultyLabel?: string;
  officialApplyUrl?: string;
  nextSchedule?: ScheduleSummary;
  isBookmarked?: boolean;
}

export interface SourceBadge {
  sourceCode: string;
  sourceName: string;
  freshness: "live" | "batch" | "cached";
}

export interface ExternalLink {
  type: "official_apply" | "official_detail" | "help" | "institution";
  url: string;
}

export interface FeeItem {
  label: string;
  amount: number;
  currency: "KRW";
}

export interface ScheduleItem {
  id: string;
  roundLabel: string;
  applicationStartAt?: string;
  applicationEndAt?: string;
  examStartAt?: string;
  resultAnnounceAt?: string;
  status: ScheduleStatus;
  statusLabel: string;
}

export interface CertificationDetail extends CertificationSummary {
  description?: string;
  examSubjects: string[];
  qualificationRequirements: string[];
  passingCriteria?: string;
  fees: FeeItem[];
  sourceBadges: SourceBadge[];
  externalLinks: ExternalLink[];
  recommendationHints: string[];
  officialDetailUrl?: string;
  lastSyncedAt?: string;
  schedules: ScheduleItem[];
}

export interface RoadmapStep {
  order: number;
  certificationId: string;
  certificationName: string;
  whyRecommended: string;
  estimatedStudyWeeks: number;
  priority: "core" | "supporting" | "optional";
  priorityLabel: string;
}

export interface RoadmapResponse {
  summary: string;
  steps: RoadmapStep[];
  warnings: string[];
}

export interface SavedRoadmapStep {
  id: string;
  position: number;
  title: string;
  description?: string;
  expectedPeriod?: string;
  certificationNames: string[];
  reasons: string[];
  warnings: string[];
}

export interface SavedRoadmap {
  id: string;
  userId: string;
  title: string;
  summary: string;
  major?: string;
  targetJob?: string;
  experienceLevel?: string;
  availablePeriod?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  steps: SavedRoadmapStep[];
}

export interface DeletedRoadmap {
  roadmapId: string;
  deleted: boolean;
}

export interface SearchFilterState {
  q: string;
  qualificationType?: QualificationType;
  field?: string;
  difficulty?: DifficultyLevel;
  sort: "relevance" | "popular" | "latest_schedule" | "alphabetical";
}

export interface AppShellNavItem {
  key: "home" | "search" | "recommendation" | "saved" | "my" | "admin";
  label: string;
  href: string;
}

export interface ApiListResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface ApiItemResponse<T> {
  item: T;
}

export interface Bookmark {
  id: string;
  certificationId: string;
  certificationName: string;
  createdAt: string;
  certification: CertificationSummary;
}

export interface DeletedBookmark {
  certificationId: string;
  deleted: boolean;
}

export type AlertType = "APPLICATION_OPEN" | "APPLICATION_CLOSE" | "EXAM_DATE" | "RESULT_ANNOUNCEMENT";
export type AlertChannel = "WEB" | "EMAIL";
export type LeadTimeUnit = "MINUTE" | "HOUR" | "DAY";

export interface Alert {
  id: string;
  certificationId: string;
  certificationName: string;
  alertType: AlertType;
  alertTypeLabel: string;
  channel: AlertChannel;
  channelLabel: string;
  leadTimeValue: number;
  leadTimeUnit: LeadTimeUnit;
  leadTimeLabel: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DeletedAlert {
  alertId: string;
  deleted: boolean;
}

export interface UserProfile {
  userId: string;
  major?: string;
  targetJob?: string;
  region?: string;
  alertEmail?: string;
  webPushEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  email?: string;
  displayName?: string;
  createdAt: string;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
}

export interface IngestionJob {
  id: string;
  sourceCode: string;
  mode: string;
  status: string;
  statusLabel: string;
  createdAt: string;
  summary: string;
}
