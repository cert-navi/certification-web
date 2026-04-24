"use client";

import Link from "next/link";
import { AuthRequiredPanel } from "@/components/auth/auth-required-panel";
import { CertificationCard } from "@/components/domain/certification-card";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useBookmarks, useDeleteBookmark } from "@/hooks/use-bookmarks";
import { formatDateTime } from "@/lib/utils/format";
import { useAuthStore } from "@/stores/auth-store";

export function BookmarksClient() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const { data, isError, isLoading, refetch } = useBookmarks();
  const deleteBookmark = useDeleteBookmark();
  const bookmarks = data?.items ?? [];

  if (!hasHydrated) {
    return <StatePanel tone="loading" title="로그인 상태를 확인하는 중입니다" description="저장한 자격증을 불러오기 전에 세션을 확인하고 있습니다." />;
  }

  if (!isAuthenticated) {
    return (
      <AuthRequiredPanel
        title="저장한 자격증은 로그인 후 볼 수 있습니다"
        description="관심 자격증을 계정에 저장하고 다시 확인하려면 로그인해주세요."
      />
    );
  }

  return (
    <PageSection
      eyebrow="Saved"
      title="저장한 자격증"
      description="로그인한 사용자 기준으로 저장한 자격증을 실제 API에서 불러옵니다."
    >
      {isLoading ? (
        <StatePanel tone="loading" title="저장 목록을 불러오는 중입니다" description="관심 등록한 자격증을 확인하고 있습니다." />
      ) : null}

      {isError ? (
        <StatePanel
          tone="error"
          title="저장 목록을 불러오지 못했습니다"
          description="백엔드 서버가 실행 중인지 확인한 뒤 다시 시도해주세요."
          actionLabel="다시 시도"
          onAction={() => void refetch()}
        />
      ) : null}

      {!isLoading && !isError && bookmarks.length > 0 ? (
        <div className="space-y-4">
          {bookmarks.map((bookmark) => (
            <SurfaceCard key={bookmark.id} className="p-5" variant="default">
              <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{bookmark.certificationName}</h2>
                  <p className="mt-1 text-sm text-[var(--color-slate-600)]">저장일 {formatDateTime(bookmark.createdAt)}</p>
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`/certifications/${bookmark.certificationId}`}
                    className="inline-flex h-10 items-center rounded-2xl bg-[var(--color-accent)] px-4 text-sm font-semibold text-white"
                  >
                    상세 보기
                  </Link>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={deleteBookmark.isPending}
                    onClick={() => deleteBookmark.mutate(bookmark.certificationId)}
                  >
                    저장 해제
                  </Button>
                </div>
              </div>
              <CertificationCard certification={bookmark.certification} compact />
            </SurfaceCard>
          ))}
        </div>
      ) : null}

      {!isLoading && !isError && bookmarks.length === 0 ? (
        <StatePanel
          title="저장한 자격증이 없습니다"
          description="탐색 화면에서 관심 있는 자격증을 저장하면 이곳에서 다시 볼 수 있습니다."
          actionHref="/search"
          actionLabel="자격증 탐색하기"
        />
      ) : null}
    </PageSection>
  );
}
