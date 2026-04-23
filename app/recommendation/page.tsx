import { RoadmapForm } from "@/components/feature/roadmap-form";
import { RoadmapResult } from "@/components/feature/roadmap-result";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { roadmapPreview } from "@/fixtures/certifications";

export default function RecommendationPage() {
  return (
    <div className="space-y-6">
      <SurfaceCard className="p-6 md:p-7" variant="hero">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="official">프로필 기반 추천</Badge>
              <Badge variant="neutral">로드맵 카드형 요약</Badge>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-ink)] md:text-4xl">
              전공과 목표 직무에 맞는
              <br />
              1차 자격증 로드맵
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--color-slate-700)]">
              입력 폼과 결과를 명확히 분리해, 추천 요청과 결과 해석이 동시에 쉬운 화면 구조로 다듬었습니다.
            </p>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-[var(--color-line)] bg-white/90 p-4 text-sm text-[var(--color-slate-700)]">
            <span>요약, 추천 이유, 예상 준비 기간, 유의사항을 각각 카드화</span>
            <span>로그인 연결 전에도 현재 세션 기준 미리보기 가능</span>
          </div>
        </div>
      </SurfaceCard>

      <div className="grid gap-6 xl:grid-cols-[minmax(360px,0.9fr)_minmax(0,1.1fr)]">
      <PageSection
        eyebrow="Input"
        title="추천 프로필 입력"
        description="명시적 로딩/결과 상태를 붙이기 쉬운 구조로, 입력 폼과 결과 영역을 분리했습니다."
      >
        <RoadmapForm />
      </PageSection>
      <PageSection
        eyebrow="Result"
        title="로드맵 미리보기"
        description="룰 기반 추천과 설명 생성 영역이 확장되기 쉬운 카드 구조입니다."
      >
        <RoadmapResult roadmap={roadmapPreview} />
      </PageSection>
      </div>
    </div>
  );
}
