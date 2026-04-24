"use client";

import { useState } from "react";
import { CertificationCard } from "@/components/domain/certification-card";
import { ScheduleTimeline } from "@/components/domain/schedule-timeline";
import { SourceBadgeGroup } from "@/components/domain/source-badge-group";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useAlerts, useCreateAlert } from "@/hooks/use-alerts";
import { useBookmarks, useCreateBookmark, useDeleteBookmark } from "@/hooks/use-bookmarks";
import { useCertificationDetail } from "@/hooks/use-certification-detail";
import { useCertifications } from "@/hooks/use-certifications";
import { formatCurrency } from "@/lib/utils/format";
import { useAuthStore } from "@/stores/auth-store";

type ActionNotice = {
  tone: "info" | "success" | "error";
  title: string;
  description: string;
} | null;

export function CertificationDetailClient({ id }: { id: string }) {
  const { data, isError, isLoading, refetch } = useCertificationDetail(id);
  const { data: similarData } = useCertifications({ size: 3 });
  const { data: bookmarksData } = useBookmarks();
  const { data: alertsData } = useAlerts();
  const createBookmark = useCreateBookmark();
  const deleteBookmark = useDeleteBookmark();
  const createAlert = useCreateAlert();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [actionNotice, setActionNotice] = useState<ActionNotice>(null);
  const detail = data?.item;
  const similar = similarData?.items.filter((certification) => certification.id !== id).slice(0, 2) ?? [];
  const existingBookmark = bookmarksData?.items.find((bookmark) => bookmark.certificationId === id);
  const existingApplicationOpenWebAlert = alertsData?.items.find(
    (alert) => alert.certificationId === id && alert.alertType === "APPLICATION_OPEN" && alert.channel === "WEB"
  );
  const isBookmarkPending = createBookmark.isPending || deleteBookmark.isPending;
  const canUseUserActions = hasHydrated && isAuthenticated;

  const showLoginNotice = () => {
    setActionNotice({
      tone: "info",
      title: "로그인이 필요합니다",
      description: "상세 정보는 계속 볼 수 있지만, 북마크와 알림은 로그인 후 사용자 계정에 저장됩니다."
    });
  };

  const handleBookmarkToggle = () => {
    if (!canUseUserActions) {
      showLoginNotice();
      return;
    }

    if (existingBookmark) {
      deleteBookmark.mutate(id, {
        onSuccess: () =>
          setActionNotice({
            tone: "success",
            title: "저장을 해제했습니다",
            description: "저장한 자격증 목록에서도 이 항목이 제거됩니다."
          }),
        onError: () =>
          setActionNotice({
            tone: "error",
            title: "저장 해제에 실패했습니다",
            description: "로그인 상태와 백엔드 서버 상태를 확인한 뒤 다시 시도해주세요."
          })
      });
      return;
    }

    createBookmark.mutate(id, {
      onSuccess: () =>
        setActionNotice({
          tone: "success",
          title: "북마크에 저장했습니다",
          description: "저장한 자격증 화면에서 다시 확인할 수 있습니다."
        }),
      onError: () =>
        setActionNotice({
          tone: "error",
          title: "북마크 저장에 실패했습니다",
          description: "로그인 상태와 백엔드 서버 상태를 확인한 뒤 다시 시도해주세요."
        })
    });
  };

  const handleCreateAlert = () => {
    if (!canUseUserActions) {
      showLoginNotice();
      return;
    }

    if (existingApplicationOpenWebAlert) {
      setActionNotice({
        tone: "info",
        title: "이미 설정된 알림입니다",
        description: "이 자격증의 접수 시작 웹 알림이 이미 등록되어 있습니다."
      });
      return;
    }

    createAlert.mutate(
      {
        certificationId: id,
        alertType: "APPLICATION_OPEN",
        channel: "WEB",
        leadTimeValue: 1,
        leadTimeUnit: "DAY",
        enabled: true
      },
      {
        onSuccess: () =>
          setActionNotice({
            tone: "success",
            title: "접수 시작 알림을 설정했습니다",
            description: "접수 시작 1일 전에 웹 알림을 받을 수 있도록 저장했습니다."
          }),
        onError: () =>
          setActionNotice({
            tone: "error",
            title: "알림 설정에 실패했습니다",
            description: "로그인 상태와 백엔드 서버 상태를 확인한 뒤 다시 시도해주세요."
          })
      }
    );
  };

  if (isLoading) {
    return <StatePanel tone="loading" title="자격증 상세 정보를 불러오는 중입니다" description="공식 출처와 일정 정보를 확인하고 있습니다." />;
  }

  if (isError) {
    return (
      <StatePanel
        tone="error"
        title="상세 정보를 불러오지 못했습니다"
        description="백엔드 서버 상태를 확인한 뒤 다시 시도해주세요."
        actionLabel="다시 시도"
        onAction={() => void refetch()}
      />
    );
  }

  if (!detail) {
    return (
      <StatePanel
        title="자격증 정보를 찾을 수 없습니다"
        description="목록에서 다시 선택하거나 검색 조건을 바꿔보세요."
        actionHref="/search"
        actionLabel="탐색으로 이동"
      />
    );
  }

  return (
    <div className="space-y-6">
      <SurfaceCard className="overflow-hidden p-6 md:p-7" variant="hero">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_320px]">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">{detail.qualificationTypeLabel}</Badge>
              {detail.field ? <Badge variant="neutral">{detail.field}</Badge> : null}
              <Badge variant="official">공식 링크 우선</Badge>
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-ink)] md:text-4xl">{detail.name}</h1>
              <p className="mt-3 text-sm leading-7 text-[var(--color-slate-700)]">{detail.description}</p>
            </div>
            <SourceBadgeGroup badges={detail.sourceBadges} lastSyncedAt={detail.lastSyncedAt} />
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-[22px] bg-white/80 px-4 py-4 ring-1 ring-[var(--color-line)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">시행기관</p>
                <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{detail.issuer}</p>
              </div>
              <div className="rounded-[22px] bg-white/80 px-4 py-4 ring-1 ring-[var(--color-line)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">난이도</p>
                <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{detail.difficultyLabel}</p>
              </div>
              <div className="rounded-[22px] bg-white/80 px-4 py-4 ring-1 ring-[var(--color-line)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-slate-500)]">다음 일정</p>
                <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{detail.nextSchedule?.roundLabel ?? "기관 확인 필요"}</p>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-3 rounded-[28px] border border-[var(--color-line)] bg-white/95 p-5 text-sm text-[var(--color-slate-700)] shadow-[var(--shadow-soft)]">
            <p className="text-sm font-semibold text-[var(--color-ink)]">공식 이동</p>
            <p className="text-sm leading-6 text-[var(--color-slate-600)]">
              서비스 내 접수는 지원하지 않고, 항상 기관 공식 페이지로 이동하는 흐름을 유지합니다.
            </p>
            <a
              href={detail.officialApplyUrl ?? "#"}
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-[var(--color-accent)] px-4 text-center font-semibold text-white shadow-[0_14px_30px_rgba(13,92,182,0.22)] transition hover:bg-[var(--color-accent-strong)]"
            >
              공식 접수처 이동
            </a>
            <a
              href={detail.officialDetailUrl ?? "#"}
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-[var(--color-line-strong)] bg-white px-4 text-center font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-surface-2)]"
            >
              공식 상세 정보 보기
            </a>
            <div className="grid gap-3 rounded-[22px] bg-[var(--color-surface)] px-4 py-4">
              <div>
                <p className="text-xs font-semibold text-[var(--color-slate-500)]">내 액션</p>
                <p className="mt-1 text-sm leading-6 text-[var(--color-slate-700)]">
                  로그인하면 이 자격증을 저장하거나 접수 시작 알림을 바로 설정할 수 있습니다.
                </p>
              </div>
              <div className="grid gap-2">
                <Button
                  type="button"
                  variant={existingBookmark ? "secondary" : "primary"}
                  disabled={!hasHydrated || isBookmarkPending}
                  onClick={handleBookmarkToggle}
                >
                  {isBookmarkPending ? "처리 중" : existingBookmark ? "저장 해제" : "북마크 저장"}
                </Button>
                <Button type="button" variant="soft" disabled={!hasHydrated || createAlert.isPending} onClick={handleCreateAlert}>
                  {createAlert.isPending ? "알림 설정 중" : "접수 시작 알림 설정"}
                </Button>
              </div>
              {actionNotice ? (
                <div
                  className={[
                    "rounded-2xl px-4 py-3 text-sm leading-6",
                    actionNotice.tone === "error"
                      ? "bg-[#fff1ef] text-[#b42318]"
                      : actionNotice.tone === "success"
                        ? "bg-[#eefbf3] text-[#087443]"
                        : "bg-white text-[var(--color-slate-700)] ring-1 ring-[var(--color-line)]"
                  ].join(" ")}
                >
                  <p className="font-semibold">{actionNotice.title}</p>
                  <p className="mt-1">{actionNotice.description}</p>
                  {actionNotice.tone === "info" && !isAuthenticated ? (
                    <div className="mt-3">
                      <ButtonLink href="/login" variant="primary" size="sm">
                        로그인하기
                      </ButtonLink>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
            <div className="rounded-[22px] bg-[var(--color-surface)] px-4 py-4">
              <p className="text-xs font-semibold text-[var(--color-slate-500)]">추천 준비 포인트</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-slate-700)]">
                {detail.recommendationHints.map((hint) => (
                  <li key={hint}>• {hint}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SurfaceCard>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.9fr)]">
        <div className="space-y-6">
          <PageSection
            eyebrow="Schedule"
            title="일정 타임라인"
            description="일정 데이터 근처에 최신화 정보와 공식 출처 문맥을 함께 두는 구성을 반영했습니다."
          >
            <ScheduleTimeline schedules={detail.schedules} />
          </PageSection>

          <PageSection
            eyebrow="Detail"
            title="응시 정보"
            description="요건, 과목, 합격 기준, 수수료를 운영 기준 페이지처럼 묶어 제공합니다."
          >
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">응시 요건</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-slate-700)]">
                  {detail.qualificationRequirements.map((requirement) => (
                    <li key={requirement}>• {requirement}</li>
                  ))}
                </ul>
              </article>
              <article className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">시험 과목</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-slate-700)]">
                  {detail.examSubjects.map((subject) => (
                    <li key={subject}>• {subject}</li>
                  ))}
                </ul>
              </article>
              <article className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">합격 기준</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--color-slate-700)]">{detail.passingCriteria}</p>
              </article>
              <article className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">수수료</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-slate-700)]">
                  {detail.fees.map((fee) => (
                    <li key={fee.label} className="flex items-center justify-between gap-4">
                      <span>{fee.label}</span>
                      <span className="font-semibold">{formatCurrency(fee.amount)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </PageSection>
        </div>

        <PageSection eyebrow="Adjacent" title="유사 자격증" description="상세 화면 이후 이어볼 수 있는 다음 후보를 함께 배치했습니다.">
          {similar.length > 0 ? (
            <div className="space-y-4">
              {similar.map((certification) => (
                <CertificationCard key={certification.id} certification={certification} compact />
              ))}
            </div>
          ) : (
            <StatePanel title="함께 볼 자격증을 불러오는 중입니다" description="탐색 API 응답이 준비되면 후보가 표시됩니다." />
          )}
        </PageSection>
      </div>
    </div>
  );
}
