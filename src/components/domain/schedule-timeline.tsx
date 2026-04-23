import { ScheduleItem } from "@/types/api";
import { formatDateTime } from "@/lib/utils/format";
import { StatusBadge } from "@/components/ui/status-badge";

export function ScheduleTimeline({ schedules }: { schedules: ScheduleItem[] }) {
  return (
    <div className="space-y-4">
      {schedules.map((schedule) => (
        <article key={schedule.id} className="relative overflow-hidden rounded-[26px] border border-[var(--color-line)] bg-white p-5 shadow-[var(--shadow-soft)]">
          <div className="absolute bottom-0 left-0 top-0 w-1.5 bg-[linear-gradient(180deg,#0d5cb6_0%,#8bc2ff_100%)]" />
          <div className="ml-3 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <StatusBadge tone="official">{schedule.statusLabel}</StatusBadge>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{schedule.roundLabel}</h3>
                <p className="mt-1 text-sm text-[var(--color-slate-600)]">접수부터 발표까지 주요 일정을 요약해 보여줍니다.</p>
              </div>
            </div>
            <div className="grid gap-2 text-sm text-[var(--color-slate-700)] lg:min-w-[330px]">
              <span className="rounded-2xl bg-[var(--color-surface)] px-4 py-3">
                접수 {formatDateTime(schedule.applicationStartAt)} ~ {formatDateTime(schedule.applicationEndAt)}
              </span>
              <span className="rounded-2xl bg-[var(--color-surface)] px-4 py-3">시험 {formatDateTime(schedule.examStartAt)}</span>
              <span className="rounded-2xl bg-[var(--color-surface)] px-4 py-3">발표 {formatDateTime(schedule.resultAnnounceAt)}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
