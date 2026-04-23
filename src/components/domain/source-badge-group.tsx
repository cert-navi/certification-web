import { SourceBadge } from "@/types/api";
import { StatusBadge } from "@/components/ui/status-badge";

export function SourceBadgeGroup({
  badges,
  lastSyncedAt
}: {
  badges: SourceBadge[];
  lastSyncedAt?: string;
}) {
  return (
    <div className="space-y-3 rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
      <div className="flex flex-wrap gap-2">
        <StatusBadge tone="official">공식 데이터 우선</StatusBadge>
        {badges.map((badge) => (
          <StatusBadge key={`${badge.sourceCode}-${badge.freshness}`} tone={badge.freshness}>
            {badge.sourceName} · {badge.freshness}
          </StatusBadge>
        ))}
      </div>
      {lastSyncedAt ? <p className="text-xs text-[var(--color-slate-500)]">마지막 동기화 {lastSyncedAt}</p> : null}
    </div>
  );
}
