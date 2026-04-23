import { StatePanel } from "@/components/ui/state-panel";

export default function SearchLoading() {
  return (
    <StatePanel
      tone="loading"
      title="탐색 결과를 준비하고 있습니다"
      description="검색 조건과 필터를 바탕으로 자격증 목록을 정리하는 중입니다."
    />
  );
}
