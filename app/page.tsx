import { CertificationCard } from "@/components/domain/certification-card";
import { SearchHero } from "@/components/feature/search-hero";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { categories, featuredCertifications, upcomingSchedules } from "@/fixtures/certifications";
import { formatDateTime } from "@/lib/utils/format";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <SearchHero />

      <PageSection
        eyebrow="Category"
        title="빠른 분류 탐색"
        description="국가기술, 국가전문, 민간자격을 한 화면에서 살펴볼 수 있게 시작점을 정리했습니다."
      >
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Badge key={category} variant="neutral" className="px-4 py-2 text-sm font-medium">
              {category}
            </Badge>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Schedule"
        title="임박한 원서접수 일정"
        description="공식 접수처 링크아웃을 전제로, 가까운 접수 일정부터 빠르게 확인할 수 있게 구성했습니다."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {upcomingSchedules.map((schedule) => (
            <SurfaceCard key={schedule.id} className="p-5" variant="soft">
              <div className="mb-4 flex items-center justify-between gap-3">
                <Badge variant="accent">{schedule.roundLabel}</Badge>
                <StatusBadge tone="official">{schedule.statusLabel}</StatusBadge>
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{schedule.name}</h3>
              <p className="mt-3 text-sm text-[var(--color-slate-600)]">
                접수 시작 {formatDateTime(schedule.applicationStartAt)}
              </p>
              <p className="mt-1 text-sm text-[var(--color-slate-600)]">
                필기/실기 {formatDateTime(schedule.examStartAt)}
              </p>
              <div className="mt-4 rounded-[20px] bg-white px-4 py-3 text-xs text-[var(--color-slate-500)] ring-1 ring-[var(--color-line)]">
                마지막 동기화 2026-04-23 15:40
              </div>
            </SurfaceCard>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Recommendation"
        title="추천 시작 자격증"
        description="입문 사용자가 바로 살펴볼 수 있는 카드 중심 구성입니다."
      >
        <div className="grid gap-4 xl:grid-cols-2">
          {featuredCertifications.map((certification) => (
            <CertificationCard key={certification.id} certification={certification} />
          ))}
        </div>
      </PageSection>
    </div>
  );
}
