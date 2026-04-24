"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { useLogout, useMe } from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";

export function AppHeader() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logoutStore = useAuthStore((state) => state.logout);
  const meQuery = useMe();
  const logout = useLogout();
  const displayName = user?.displayName ?? user?.email ?? "사용자";

  useEffect(() => {
    if (meQuery.isError) {
      logoutStore();
    }
  }, [logoutStore, meQuery.isError]);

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
          {isAuthenticated ? (
            <>
              <span className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-[var(--color-ink)] ring-1 ring-[var(--color-line)]">
                {displayName}
              </span>
              <Button variant="secondary" size="sm" disabled={logout.isPending} onClick={() => logout.mutate()}>
                로그아웃
              </Button>
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="secondary" size="sm">
                로그인
              </ButtonLink>
              <ButtonLink href="/register" variant="primary" size="sm">
                회원가입
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
