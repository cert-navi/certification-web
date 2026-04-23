import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldLabel, SelectField, TextAreaField, TextField } from "@/components/ui/field";

export function RoadmapForm() {
  return (
    <form className="space-y-4">
      <label className="block">
        <FieldLabel>전공</FieldLabel>
        <TextField defaultValue="전기공학" />
      </label>
      <label className="block">
        <FieldLabel>목표 직무</FieldLabel>
        <TextField defaultValue="전기설비 엔지니어" />
      </label>
      <label className="block">
        <FieldLabel>경험 수준</FieldLabel>
        <SelectField defaultValue="student">
          <option value="student">학생</option>
          <option value="beginner">입문</option>
          <option value="junior">주니어</option>
          <option value="experienced">경력자</option>
        </SelectField>
      </label>
      <div className="rounded-[24px] bg-[var(--color-surface)] p-4">
        <p className="text-sm font-semibold text-[var(--color-ink)]">선호 자격 유형</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="accent">국가기술</Badge>
          <Badge variant="neutral">국가전문</Badge>
          <Badge variant="neutral">민간</Badge>
        </div>
      </div>
      <label className="block">
        <FieldLabel>메모</FieldLabel>
        <TextAreaField defaultValue="공기업 전기직과 현장 실무 확장 가능성을 함께 보고 싶어요." />
      </label>
      <div className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-slate-600)]">
        추천 결과는 현재 mock 기반이지만, 이후 API 연결 시 동일한 입력 레이아웃을 유지할 수 있게 구성했습니다.
      </div>
      <Button type="button" className="w-full" size="lg">
        추천 생성 연결 준비
      </Button>
    </form>
  );
}
