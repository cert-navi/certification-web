import { AppShellNavItem, CertificationSummary, RoadmapResponse } from "@/types/api";

// API가 연결된 검색/상세/저장/알림/마이 데이터 소스가 아니라,
// 홈/관리자/추천 미리보기와 네비게이션 구성을 위한 정적 preview fixture입니다.

export const categories = ["전기/전자", "정보통신", "회계/세무", "산업안전", "보건/복지"];

export const qualificationTypes = [
  { value: "national_technical", label: "국가기술" },
  { value: "national_professional", label: "국가전문" },
  { value: "private", label: "민간" },
  { value: "accredited_private", label: "공인민간" }
] as const;

export const mobileBottomNav: AppShellNavItem[] = [
  { key: "home", label: "홈", href: "/" },
  { key: "search", label: "탐색", href: "/search" },
  { key: "recommendation", label: "추천", href: "/recommendation" },
  { key: "saved", label: "저장", href: "/saved/bookmarks" },
  { key: "my", label: "MY", href: "/my" }
];

export const desktopRailNav: AppShellNavItem[] = [
  ...mobileBottomNav,
  { key: "admin", label: "관리자", href: "/admin/ingestion" }
];

const baseCertifications: CertificationSummary[] = [
  {
    id: "electrical-engineer",
    name: "전기기사",
    qualificationType: "national_technical",
    qualificationTypeLabel: "국가기술자격",
    field: "전기/전자",
    issuer: "한국산업인력공단",
    difficulty: "advanced",
    difficultyLabel: "상",
    officialApplyUrl: "https://www.q-net.or.kr",
    nextSchedule: {
      roundLabel: "2026-2회",
      applicationStartAt: "2026-05-10T09:00:00+09:00",
      applicationEndAt: "2026-05-13T18:00:00+09:00",
      examStartAt: "2026-06-08T09:00:00+09:00",
      resultAnnounceAt: "2026-07-12T09:00:00+09:00"
    },
    isBookmarked: true
  },
  {
    id: "information-security-industrial",
    name: "정보보안산업기사",
    qualificationType: "national_technical",
    qualificationTypeLabel: "국가기술자격",
    field: "정보통신",
    issuer: "한국산업인력공단",
    difficulty: "intermediate",
    difficultyLabel: "중",
    officialApplyUrl: "https://www.q-net.or.kr",
    nextSchedule: {
      roundLabel: "2026-3회",
      applicationStartAt: "2026-08-01T09:00:00+09:00",
      applicationEndAt: "2026-08-04T18:00:00+09:00",
      examStartAt: "2026-09-02T09:00:00+09:00",
      resultAnnounceAt: "2026-10-10T09:00:00+09:00"
    },
    isBookmarked: false
  },
  {
    id: "accounting-manager",
    name: "전산회계 1급",
    qualificationType: "private",
    qualificationTypeLabel: "민간자격",
    field: "회계/세무",
    issuer: "한국세무사회",
    difficulty: "introductory",
    difficultyLabel: "하",
    officialApplyUrl: "https://license.kacpta.or.kr",
    nextSchedule: {
      roundLabel: "2026-6월",
      applicationStartAt: "2026-06-03T10:00:00+09:00",
      applicationEndAt: "2026-06-06T18:00:00+09:00",
      examStartAt: "2026-06-21T10:00:00+09:00",
      resultAnnounceAt: "2026-06-30T10:00:00+09:00"
    },
    isBookmarked: false
  }
];

export const featuredCertifications = baseCertifications.slice(0, 2);

export const upcomingSchedules = baseCertifications.map((certification) => ({
  id: certification.id,
  name: certification.name,
  roundLabel: certification.nextSchedule?.roundLabel ?? "-",
  applicationStartAt: certification.nextSchedule?.applicationStartAt ?? "",
  examStartAt: certification.nextSchedule?.examStartAt ?? "",
  statusLabel: certification.isBookmarked ? "관심 등록됨" : "탐색 가능"
}));

export const roadmapPreview: RoadmapResponse = {
  summary:
    "전기공학 전공과 설비 직무 목표를 기준으로, 채용 활용도가 높고 학습 순서가 자연스러운 자격증을 우선 배치했습니다.",
  steps: [
    {
      order: 1,
      certificationId: "electrical-engineer",
      certificationName: "전기기사",
      whyRecommended: "전공 적합도와 현장/공기업 활용도가 모두 높습니다.",
      estimatedStudyWeeks: 14,
      priority: "core",
      priorityLabel: "핵심"
    },
    {
      order: 2,
      certificationId: "electrical-construction-engineer",
      certificationName: "전기공사기사",
      whyRecommended: "시공과 유지관리 실무 확장에 도움이 됩니다.",
      estimatedStudyWeeks: 10,
      priority: "supporting",
      priorityLabel: "보조"
    },
    {
      order: 3,
      certificationId: "fire-protection-engineer",
      certificationName: "소방설비기사",
      whyRecommended: "설비 직무 확장성과 안전 분야 연계를 함께 볼 수 있습니다.",
      estimatedStudyWeeks: 12,
      priority: "optional",
      priorityLabel: "선택"
    }
  ],
  warnings: ["민간자격 일정은 기관별 편차가 있으므로 공식 사이트에서 최종 확인이 필요합니다."]
};

export const ingestionJobs = [
  {
    id: "job-1",
    sourceCode: "hrdk_technical",
    mode: "incremental",
    status: "succeeded",
    statusLabel: "성공",
    createdAt: "2026-04-23 14:30",
    summary: "국가기술자격 일정 42건 반영"
  },
  {
    id: "job-2",
    sourceCode: "pqi_private",
    mode: "full",
    status: "running",
    statusLabel: "실행 중",
    createdAt: "2026-04-23 15:10",
    summary: "민간자격 카탈로그 전체 점검"
  }
];

export const sourceHealth = [
  { sourceCode: "hrdk_technical", sourceName: "Q-Net", statusLabel: "정상", lastSuccessAt: "2026-04-23 14:30" },
  { sourceCode: "careernet", sourceName: "CareerNet / NCS", statusLabel: "정상", lastSuccessAt: "2026-04-23 08:00" },
  { sourceCode: "pqi_private", sourceName: "민간자격 카탈로그", statusLabel: "점검 중", lastSuccessAt: "2026-04-22 23:10" }
];
