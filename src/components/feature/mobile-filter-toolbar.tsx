import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";

export function MobileFilterToolbar() {
  return (
    <div className="space-y-3 xl:hidden">
      <SurfaceCard className="p-4" variant="default">
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" className="min-w-[92px]">
            필터
          </Button>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--color-ink)]">모바일 탐색 패널</p>
            <p className="truncate text-xs text-[var(--color-slate-500)]">검색어, 자격 구분, 정렬 기준을 한 번에 확인</p>
          </div>
        </div>
      </SurfaceCard>
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Badge variant="accent">관련도순</Badge>
        <Badge variant="neutral">국가기술</Badge>
        <Badge variant="neutral">전기/전자</Badge>
        <Badge variant="neutral">최신 일정순</Badge>
      </div>
    </div>
  );
}
