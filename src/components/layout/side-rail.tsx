"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { desktopRailNav } from "@/fixtures/certifications";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

export function SideRail() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 self-start rounded-[30px] border border-[var(--color-line)] bg-[rgba(255,255,255,0.94)] p-4 shadow-[var(--shadow-strong)] backdrop-blur">
      <div className="mb-5 rounded-[24px] bg-[linear-gradient(180deg,#f7fbff_0%,#edf4ff_100%)] p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-slate-500)]">Navigator</p>
        <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-[var(--color-ink)]">자격증 탐색 워크스페이스</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="official">공식 데이터</Badge>
          <Badge variant="neutral">모바일 우선</Badge>
        </div>
      </div>
      <nav className="space-y-1.5">
        {desktopRailNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all",
                active
                  ? "bg-[linear-gradient(135deg,#0d5cb6_0%,#1b73df_100%)] text-white shadow-[0_14px_30px_rgba(13,92,182,0.20)]"
                  : "text-[var(--color-slate-700)] hover:bg-[var(--color-surface-2)]"
              )}
            >
              <span>{item.label}</span>
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-opacity",
                  active ? "bg-white/85 opacity-100" : "bg-[var(--color-line-strong)] opacity-0 group-hover:opacity-100"
                )}
              />
            </Link>
          );
        })}
      </nav>
      <div className="mt-5 rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
        <p className="text-xs font-semibold text-[var(--color-slate-500)]">운영 원칙</p>
        <p className="mt-2 text-sm leading-6 text-[var(--color-slate-700)]">
          공식 접수는 링크아웃으로 유지하고, 일정 근처에는 최신화 시각과 상태 배지를 함께 보여줍니다.
        </p>
      </div>
    </aside>
  );
}
