import Link from "next/link";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { bookmarks } from "@/fixtures/certifications";

export default function BookmarksPage() {
  return (
    <PageSection
      eyebrow="Saved"
      title="저장한 자격증"
      description="인증 연결 전 단계이므로 목록 UI와 빈 상태 처리만 먼저 준비했습니다."
    >
      <div className="space-y-4">
        {bookmarks.map((bookmark) => (
          <SurfaceCard key={bookmark.id} className="p-5" variant="default">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{bookmark.certificationName}</h2>
                <p className="mt-1 text-sm text-[var(--color-slate-600)]">저장일 {bookmark.createdAt}</p>
              </div>
              <div className="flex gap-3">
                <Link
                  href={`/certifications/${bookmark.certificationId}`}
                  className="inline-flex h-10 items-center rounded-2xl bg-[var(--color-accent)] px-4 text-sm font-semibold text-white"
                >
                  상세 보기
                </Link>
                <Button variant="secondary" size="sm">
                  삭제 준비
                </Button>
              </div>
            </div>
          </SurfaceCard>
        ))}
      </div>
    </PageSection>
  );
}
