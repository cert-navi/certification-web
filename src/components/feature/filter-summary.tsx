import { qualificationTypes } from "@/fixtures/certifications";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { SurfaceCard } from "@/components/ui/surface-card";

export function FilterSummary() {
  return (
    <SurfaceCard className="p-5 md:p-6" variant="default">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">필터</h2>
          <p className="mt-1 text-sm text-[var(--color-slate-600)]">조건을 조합해 원하는 자격증을 빠르게 좁힙니다.</p>
        </div>
        <Badge variant="neutral">공유 가능한 탐색</Badge>
      </div>
      <div className="mt-5 space-y-4 text-sm text-[var(--color-slate-700)]">
        <div className="rounded-[24px] bg-[var(--color-surface)] p-4">
          <p className="font-semibold text-[var(--color-ink)]">검색어</p>
          <TextField defaultValue="전기, 정보보안, 회계, 안전" className="mt-3 bg-white" />
        </div>
        <div className="rounded-[24px] bg-[var(--color-surface)] p-4">
          <p className="font-semibold text-[var(--color-ink)]">자격 구분</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {qualificationTypes.map((item) => (
              <Badge key={item.value} variant="neutral">{item.label}</Badge>
            ))}
          </div>
        </div>
        <div className="rounded-[24px] bg-[var(--color-surface)] p-4">
          <p className="font-semibold text-[var(--color-ink)]">정렬 / 상태</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="accent">관련도순</Badge>
            <Badge variant="neutral">인기순</Badge>
            <Badge variant="neutral">최신 일정순</Badge>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
          <Button variant="primary" size="md">필터 적용</Button>
          <Button variant="secondary" size="md">초기화</Button>
        </div>
      </div>
    </SurfaceCard>
  );
}
