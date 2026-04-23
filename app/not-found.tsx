import { StatePanel } from "@/components/ui/state-panel";

export default function NotFound() {
  return (
    <StatePanel
      title="자격증 정보를 찾을 수 없습니다"
      description="아직 수집되지 않았거나 경로가 잘못되었을 수 있습니다. 홈으로 돌아가 다시 탐색해보세요."
      actionHref="/"
      actionLabel="홈으로 이동"
      tone="warning"
    >
      <div className="rounded-full bg-[var(--color-warning-soft)] px-4 py-2 text-sm font-semibold text-[var(--color-warning)]">
        404
      </div>
    </StatePanel>
  );
}
