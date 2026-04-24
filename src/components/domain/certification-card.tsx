"use client";

import { CertificationSummary } from "@/types/api";
import { formatDateTime } from "@/lib/utils/format";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { useCreateBookmark, useDeleteBookmark } from "@/hooks/use-bookmarks";

export function CertificationCard({
  certification,
  compact = false
}: {
  certification: CertificationSummary;
  compact?: boolean;
}) {
  const createBookmark = useCreateBookmark();
  const deleteBookmark = useDeleteBookmark();
  const isMutating = createBookmark.isPending || deleteBookmark.isPending;
  const bookmarkLabel = certification.isBookmarked ? "저장 해제" : "저장하기";

  const handleBookmarkClick = () => {
    if (certification.isBookmarked) {
      deleteBookmark.mutate(certification.id);
      return;
    }

    createBookmark.mutate(certification.id);
  };

  return (
    <SurfaceCard className="p-5 md:p-6" variant={compact ? "soft" : "default"}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{certification.qualificationTypeLabel}</Badge>
            {certification.field ? <Badge variant="neutral">{certification.field}</Badge> : null}
            {certification.isBookmarked ? <StatusBadge tone="official">저장됨</StatusBadge> : null}
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">{certification.name}</h2>
            <p className="mt-1 text-sm text-[var(--color-slate-600)]">
              {certification.issuer} · 난이도 {certification.difficultyLabel}
            </p>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="rounded-[22px] bg-[var(--color-surface)] px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">다음 회차</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{certification.nextSchedule?.roundLabel ?? "기관 확인 필요"}</p>
            </div>
            <div className="rounded-[22px] bg-[var(--color-surface)] px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">접수 시작</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">
                {certification.nextSchedule?.applicationStartAt
                  ? formatDateTime(certification.nextSchedule.applicationStartAt)
                  : "기관 확인 필요"}
              </p>
            </div>
          </div>
        </div>
        <div className={`grid gap-2 ${compact ? "lg:min-w-44" : "lg:min-w-56"}`}>
          <ButtonLink href={`/certifications/${certification.id}`} size={compact ? "sm" : "md"}>
            상세 보기
          </ButtonLink>
          <a
            href={certification.officialApplyUrl ?? "#"}
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-[var(--color-line-strong)] bg-white px-4 text-center text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-surface-2)]"
          >
            공식 링크
          </a>
          <Button variant={certification.isBookmarked ? "secondary" : "soft"} size={compact ? "sm" : "md"} disabled={isMutating} onClick={handleBookmarkClick}>
            {bookmarkLabel}
          </Button>
        </div>
      </div>
    </SurfaceCard>
  );
}
