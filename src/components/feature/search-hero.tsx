import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { TextField } from "@/components/ui/field";

export function SearchHero() {
  return (
    <SurfaceCard className="overflow-hidden p-6 md:p-8" variant="hero">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_340px] xl:items-end">
        <div className="relative">
          <div className="absolute right-0 top-0 hidden h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(127,184,255,0.35)_0%,rgba(127,184,255,0)_70%)] blur-2xl lg:block" />
          <div className="flex flex-wrap gap-2">
            <Badge variant="official">공식 소스 우선</Badge>
            <Badge variant="neutral">최신화 시각 노출</Badge>
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">Certification Navigator</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-ink)] md:text-5xl">
            자격증 탐색부터 일정 확인,
            <br />
            추천 로드맵까지 한 번에
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-slate-700)] md:text-base">
            공공정보 서비스의 신뢰감과 생산성 웹앱의 탐색 밀도를 함께 담아, 접수 일정과 공식 링크를 빠르게 확인할 수 있게 구성했습니다.
          </p>
          <div className="mt-6 rounded-[24px] border border-[var(--color-line)] bg-white/90 p-3 shadow-[var(--shadow-soft)]">
            <div className="flex flex-col gap-3 lg:flex-row">
              <TextField defaultValue="전기기사, 정보보안, 회계, 안전" aria-label="자격증 검색" className="flex-1 bg-[var(--color-surface)]" />
              <ButtonLink href="/search" size="lg" className="lg:min-w-[140px]">
                검색하기
              </ButtonLink>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/search">
              자격증 탐색 시작
            </ButtonLink>
            <ButtonLink href="/recommendation" variant="secondary">
              추천 로드맵 보기
            </ButtonLink>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-[22px] bg-white/75 px-4 py-4 ring-1 ring-[var(--color-line)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">신뢰 기준</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">공식 접수처 링크 우선</p>
            </div>
            <div className="rounded-[22px] bg-white/75 px-4 py-4 ring-1 ring-[var(--color-line)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">탐색 방식</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">검색 + 필터 + 추천 흐름</p>
            </div>
            <div className="rounded-[22px] bg-white/75 px-4 py-4 ring-1 ring-[var(--color-line)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">최근 갱신</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">2026-04-23 15:40</p>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] border border-white/80 bg-[rgba(255,255,255,0.9)] p-5 shadow-[var(--shadow-soft)]">
          <p className="text-sm font-semibold text-[var(--color-slate-700)]">오늘의 시작 포인트</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--color-slate-600)]">
            <div className="rounded-[22px] bg-[var(--color-surface)] p-4">
              <p className="font-semibold text-[var(--color-ink)]">검색 / 탐색</p>
              <p className="mt-1 leading-6">카테고리와 난이도로 빠르게 좁히고 다음 접수 일정을 먼저 확인합니다.</p>
            </div>
            <div className="rounded-[22px] bg-[var(--color-surface)] p-4">
              <p className="font-semibold text-[var(--color-ink)]">상세</p>
              <p className="mt-1 leading-6">공식 링크, 일정, 응시요건, 수수료를 한 번에 봅니다.</p>
            </div>
            <div className="rounded-[22px] bg-[var(--color-surface)] p-4">
              <p className="font-semibold text-[var(--color-ink)]">추천</p>
              <p className="mt-1 leading-6">전공과 목표 직무 기준으로 1차 로드맵을 생성합니다.</p>
            </div>
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
