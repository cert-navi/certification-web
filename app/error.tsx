"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatePanel
      tone="error"
      title="화면을 불러오지 못했습니다"
      description="일시적인 오류일 수 있습니다. 다시 시도하거나 홈으로 이동해 탐색을 이어가세요."
      actionHref="/"
      actionLabel="홈으로 이동"
    >
      <div className="rounded-full bg-[var(--color-danger-soft)] px-4 py-2 text-sm font-semibold text-[var(--color-danger)]">
        오류 발생
      </div>
      <div className="mt-4">
        <Button variant="secondary" onClick={reset}>
          다시 시도
        </Button>
      </div>
    </StatePanel>
  );
}
