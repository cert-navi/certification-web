"use client";

import { useState } from "react";
import { RoadmapForm } from "@/components/feature/roadmap-form";
import { RoadmapResult } from "@/components/feature/roadmap-result";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { SurfaceCard } from "@/components/ui/surface-card";
import { roadmapPreview } from "@/fixtures/certifications";
import { useCreateRoadmap } from "@/hooks/use-roadmaps";
import { RoadmapPayload } from "@/lib/api/roadmaps";
import { useAuthStore } from "@/stores/auth-store";

function createPreviewPayload(): RoadmapPayload {
  return {
    title: "전기설비 엔지니어 추천 로드맵",
    summary: roadmapPreview.summary,
    major: "전기공학",
    targetJob: "전기설비 엔지니어",
    experienceLevel: "student",
    availablePeriod: "6개월",
    notes: "공기업 전기직과 현장 실무 확장 가능성을 함께 보고 싶어요.",
    steps: roadmapPreview.steps.map((step) => ({
      position: step.order,
      title: step.certificationName,
      description: step.whyRecommended,
      expectedPeriod: `${step.estimatedStudyWeeks}주`,
      certificationNames: [step.certificationName],
      reasons: [step.whyRecommended],
      warnings: roadmapPreview.warnings
    }))
  };
}

export function RecommendationClient() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const createRoadmap = useCreateRoadmap();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const handleSave = () => {
    if (!hasHydrated || !isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }

    setShowLoginPrompt(false);
    createRoadmap.mutate(createPreviewPayload());
  };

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
              입력 폼과 결과를 명확히 분리해, 추천 요청과 결과 저장 흐름이 동시에 쉬운 화면 구조입니다.
            </p>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-[var(--color-line)] bg-white/90 p-4 text-sm text-[var(--color-slate-700)]">
            <span>요약, 추천 이유, 예상 준비 기간, 유의사항을 각각 카드화</span>
            <span>로그인 후 생성 결과를 내 로드맵으로 저장</span>
          </div>
        </div>
      </SurfaceCard>

      {hasHydrated && (!isAuthenticated || showLoginPrompt) ? (
        <StatePanel
          title="로그인하면 로드맵을 저장할 수 있습니다"
          description="추천 미리보기는 볼 수 있지만, 저장과 마이페이지 조회는 로그인 후 사용할 수 있습니다."
          actionHref="/login"
          actionLabel="로그인하기"
        />
      ) : null}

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
          description="현재 mock 추천 결과를 로그인 사용자 로드맵으로 저장할 수 있습니다."
        >
          <div className="space-y-4">
            <RoadmapResult roadmap={roadmapPreview} />
            <SurfaceCard className="p-5" variant="soft">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">이 로드맵 저장</h2>
                  <p className="mt-1 text-sm text-[var(--color-slate-600)]">저장하면 마이페이지에서 최근 생성한 로드맵으로 확인할 수 있습니다.</p>
                </div>
                <Button type="button" disabled={!hasHydrated || createRoadmap.isPending} onClick={handleSave}>
                  {createRoadmap.isPending ? "저장 중" : isAuthenticated ? "저장하기" : "로그인 후 저장"}
                </Button>
              </div>
              {createRoadmap.isSuccess ? (
                <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[var(--color-accent-strong)]">
                  로드맵을 저장했습니다. 마이페이지에서 확인해보세요.
                </p>
              ) : null}
              {createRoadmap.isError ? (
                <p className="mt-4 rounded-2xl bg-[#fff1ef] px-4 py-3 text-sm font-semibold text-[#b42318]">
                  로드맵 저장에 실패했습니다. 로그인 상태와 백엔드 서버를 확인해주세요.
                </p>
              ) : null}
            </SurfaceCard>
          </div>
        </PageSection>
      </div>
    </div>
  );
}
