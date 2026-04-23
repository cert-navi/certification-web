"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileBottomNav } from "@/fixtures/certifications";
import { cn } from "@/lib/utils/cn";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-[var(--color-line)] bg-[rgba(255,255,255,0.96)] px-2 py-2 shadow-[0_-18px_40px_rgba(18,37,67,0.10)] backdrop-blur xl:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-1.5">
        {mobileBottomNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "rounded-2xl px-3 py-2.5 text-center text-[11px] font-semibold transition-all",
                active ? "bg-[var(--color-accent)] text-white shadow-[0_12px_24px_rgba(13,92,182,0.18)]" : "text-[var(--color-slate-600)]"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
