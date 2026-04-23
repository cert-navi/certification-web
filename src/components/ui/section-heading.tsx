import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "text-center" : "", className)}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-slate-500)]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-[clamp(1.5rem,2vw,2.125rem)] font-semibold tracking-[-0.03em] text-[var(--color-ink)]">
        {title}
      </h2>
      {description ? <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--color-slate-600)]">{description}</p> : null}
    </div>
  );
}
