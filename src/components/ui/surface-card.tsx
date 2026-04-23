import { cn } from "@/lib/utils/cn";

const variants = {
  default: "bg-white ring-1 ring-[var(--color-line)] shadow-[var(--shadow-panel)]",
  soft: "bg-[var(--color-surface)] ring-1 ring-[var(--color-line)] shadow-[var(--shadow-soft)]",
  elevated: "bg-white ring-1 ring-[var(--color-line)] shadow-[var(--shadow-strong)]",
  hero: "bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(240,247,255,0.96)_100%)] ring-1 ring-[var(--color-line)] shadow-[var(--shadow-strong)]"
} as const;

export function SurfaceCard({
  children,
  className,
  variant = "default"
}: {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
}) {
  return <article className={cn("rounded-[28px] p-6", variants[variant], className)}>{children}</article>;
}
