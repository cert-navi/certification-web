import { cn } from "@/lib/utils/cn";

const variants = {
  accent: "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)]",
  neutral: "bg-[var(--color-surface-2)] text-[var(--color-slate-700)] ring-1 ring-[var(--color-line)]",
  success: "bg-[var(--color-success-soft)] text-[var(--color-success)]",
  warning: "bg-[var(--color-warning-soft)] text-[var(--color-warning)]",
  danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger)]",
  official: "bg-[#e1f0ff] text-[#0d5cb6]"
} as const;

export function Badge({
  children,
  className,
  variant = "neutral"
}: {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.02em]",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
