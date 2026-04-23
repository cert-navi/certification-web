import { StatePanel } from "@/components/ui/state-panel";

export default function Loading() {
  return (
    <StatePanel
      tone="loading"
      title="화면을 불러오는 중입니다"
      description="자격증 목록과 일정, 추천 정보를 차례대로 준비하고 있습니다."
    >
      <div className="flex gap-2">
        <span className="h-3 w-3 animate-pulse rounded-full bg-[var(--color-accent)]" />
        <span className="h-3 w-3 animate-pulse rounded-full bg-[var(--color-accent)] [animation-delay:120ms]" />
        <span className="h-3 w-3 animate-pulse rounded-full bg-[var(--color-accent)] [animation-delay:240ms]" />
      </div>
    </StatePanel>
  );
}
