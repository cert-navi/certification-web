import { CertificationCard } from "@/components/domain/certification-card";
import { FilterSummary } from "@/components/feature/filter-summary";
import { MobileFilterToolbar } from "@/components/feature/mobile-filter-toolbar";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { StatePanel } from "@/components/ui/state-panel";
import { certifications } from "@/fixtures/certifications";

export default function SearchPage() {
  const hasResults = certifications.length > 0;

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <FilterSummary />
      </aside>
      <PageSection
        eyebrow="Explore"
        title="탐색 결과"
        description="URL 쿼리와 연결될 필터 영역을 대비해 고정형 사이드 패널 구조로 준비했습니다."
      >
        <MobileFilterToolbar />
        <div className="mb-5 flex flex-col gap-3 border-b border-[var(--color-line)] pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">총 {certifications.length}건</Badge>
            <Badge variant="neutral">정렬: 관련도순</Badge>
            <Badge variant="neutral">공식 링크 포함</Badge>
          </div>
          <p className="text-sm text-[var(--color-slate-600)]">모바일에서는 필터 드로어, 데스크톱에서는 고정 패널 구조를 유지합니다.</p>
        </div>
        {hasResults ? (
          <div className="space-y-4">
            {certifications.map((certification) => (
              <CertificationCard key={certification.id} certification={certification} />
            ))}
          </div>
        ) : (
          <StatePanel
            title="조건에 맞는 자격증이 없습니다"
            description="필터를 초기화하거나 검색어를 바꿔서 다시 탐색해보세요."
            actionHref="/search"
            actionLabel="조건 초기화"
          />
        )}
      </PageSection>
    </div>
  );
}
