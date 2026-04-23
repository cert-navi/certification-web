import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-[rgba(248,251,255,0.86)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-4 px-4 py-4 md:px-6 xl:px-8 2xl:px-10">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0d5cb6_0%,#1d7df2_100%)] text-sm font-bold text-white shadow-[0_16px_32px_rgba(13,92,182,0.26)]">
              CN
            </div>
            <div className="min-w-0">
              <p className="text-lg font-semibold tracking-[-0.03em] text-[var(--color-ink)]">자격증 네비</p>
              <p className="hidden text-xs text-[var(--color-slate-500)] md:block">공식 일정과 추천 로드맵을 한곳에서</p>
            </div>
          </Link>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Badge variant="official">공식 소스 우선</Badge>
          <Badge variant="neutral">마지막 동기화 표시 유지</Badge>
          <ButtonLink href="/recommendation" variant="secondary" size="sm">
            추천 시작
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
