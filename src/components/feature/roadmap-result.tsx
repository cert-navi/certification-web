import { RoadmapResponse } from "@/types/api";
import { Badge } from "@/components/ui/badge";
import { SurfaceCard } from "@/components/ui/surface-card";

export function RoadmapResult({ roadmap }: { roadmap: RoadmapResponse }) {
  return (
    <div className="space-y-4">
      <SurfaceCard className="p-5" variant="soft">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="official">로드맵 요약</Badge>
          <Badge variant="neutral">예상 기간 포함</Badge>
        </div>
        <p className="mt-4 text-sm leading-7 text-[var(--color-slate-700)]">{roadmap.summary}</p>
      </SurfaceCard>

      {roadmap.steps.map((step) => (
        <SurfaceCard key={step.order} className="p-5" variant="default">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0d5cb6_0%,#1d7df2_100%)] text-sm font-semibold text-white shadow-[0_12px_24px_rgba(13,92,182,0.24)]">
              {step.order}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{step.certificationName}</h3>
                <Badge variant={step.priority === "core" ? "accent" : step.priority === "supporting" ? "neutral" : "warning"}>
                  {step.priorityLabel}
                </Badge>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--color-slate-700)]">{step.whyRecommended}</p>
              <div className="mt-3 rounded-[22px] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-slate-600)]">
                예상 학습 {step.estimatedStudyWeeks}주
              </div>
            </div>
          </div>
        </SurfaceCard>
      ))}

      <SurfaceCard className="p-5" variant="default">
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">유의사항</h2>
        <ul className="mt-4 space-y-2 text-sm text-[var(--color-slate-700)]">
          {roadmap.warnings.map((warning) => (
            <li key={warning}>• {warning}</li>
          ))}
        </ul>
      </SurfaceCard>
    </div>
  );
}
