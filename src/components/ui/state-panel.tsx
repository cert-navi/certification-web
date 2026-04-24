import { Button, ButtonLink } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { cn } from "@/lib/utils/cn";

const tones = {
  neutral: "from-white to-[var(--color-surface)]",
  warning: "from-[#fff8ef] to-white",
  error: "from-[#fff1ef] to-white",
  loading: "from-[#f3f9ff] to-white"
} as const;

export function StatePanel({
  title,
  description,
  tone = "neutral",
  actionHref,
  actionLabel,
  onAction,
  className,
  children
}: {
  title: string;
  description: string;
  tone?: keyof typeof tones;
  actionHref?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <SurfaceCard
      className={cn(
        "bg-[linear-gradient(180deg,var(--tw-gradient-stops))] p-8 text-center",
        tones[tone],
        className
      )}
      variant="default"
    >
      {children ? <div className="mb-4 flex justify-center">{children}</div> : null}
      <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--color-ink)]">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[var(--color-slate-600)]">{description}</p>
      {actionHref && actionLabel ? (
        <div className="mt-6">
          <ButtonLink href={actionHref} variant="primary">
            {actionLabel}
          </ButtonLink>
        </div>
      ) : null}
      {!actionHref && actionLabel && onAction ? (
        <div className="mt-6">
          <Button type="button" variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </SurfaceCard>
  );
}
