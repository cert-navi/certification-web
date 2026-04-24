"use client";

import { CertificationCard } from "@/components/domain/certification-card";
import { FilterSummary } from "@/components/feature/filter-summary";
import { MobileFilterToolbar } from "@/components/feature/mobile-filter-toolbar";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { StatePanel } from "@/components/ui/state-panel";
import { useCertifications } from "@/hooks/use-certifications";
import { CertificationListParams } from "@/lib/api/certifications";

export function SearchClient({ params }: { params: CertificationListParams }) {
  const { data, isError, isLoading, refetch } = useCertifications(params);
  const items = data?.items ?? [];
  const hasResults = items.length > 0;

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="xl:sticky xl:top-24 xl:self-start">
        <FilterSummary />
      </aside>
      <PageSection
        eyebrow="Explore"
        title="탐색 결과"
        description="실제 API 응답을 기준으로 검색 결과를 표시하고, 필터 구조는 기존 화면 흐름을 유지합니다."
      >
        <MobileFilterToolbar />
        <div className="mb-5 flex flex-col gap-3 border-b border-[var(--color-line)] pb-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">총 {data?.total ?? 0}건</Badge>
            <Badge variant="neutral">정렬: 관련도순</Badge>
            <Badge variant="neutral">공식 링크 포함</Badge>
          </div>
          <p className="text-sm text-[var(--color-slate-600)]">모바일에서는 필터 드로어, 데스크톱에서는 고정 패널 구조를 유지합니다.</p>
        </div>

        {isLoading ? (
          <StatePanel title="자격증 정보를 불러오는 중입니다" description="공식 출처 기반 데이터를 확인하고 있습니다." />
        ) : null}

        {isError ? (
          <StatePanel
            title="탐색 결과를 불러오지 못했습니다"
            description="백엔드 서버가 실행 중인지 확인한 뒤 다시 시도해주세요."
            actionLabel="다시 시도"
            onAction={() => void refetch()}
          />
        ) : null}

        {!isLoading && !isError && hasResults ? (
          <div className="space-y-4">
            {items.map((certification) => (
              <CertificationCard key={certification.id} certification={certification} />
            ))}
          </div>
        ) : null}

        {!isLoading && !isError && !hasResults ? (
          <StatePanel
            title="조건에 맞는 자격증이 없습니다"
            description="필터를 초기화하거나 검색어를 바꿔서 다시 탐색해보세요."
            actionHref="/search"
            actionLabel="조건 초기화"
          />
        ) : null}
      </PageSection>
    </div>
  );
}
