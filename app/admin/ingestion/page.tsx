import { AdminJobTable } from "@/components/admin/admin-job-table";
import { PageSection } from "@/components/layout/page-section";
import { StatusBadge } from "@/components/ui/status-badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { ingestionJobs, sourceHealth } from "@/fixtures/certifications";

export default function AdminIngestionPage() {
  return (
    <div className="space-y-6">
      <PageSection eyebrow="Admin" title="소스 상태" description="데스크톱 우선의 운영 화면을 대비한 상태 보드입니다.">
        <div className="grid gap-4 xl:grid-cols-3">
          {sourceHealth.map((source) => (
            <SurfaceCard key={source.sourceCode} className="p-5" variant="default">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{source.sourceName}</h2>
                <StatusBadge tone={source.statusLabel === "정상" ? "ok" : "warning"}>
                  {source.statusLabel}
                </StatusBadge>
              </div>
              <p className="mt-3 text-sm text-[var(--color-slate-600)]">마지막 성공 {source.lastSuccessAt}</p>
            </SurfaceCard>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="Jobs" title="수집 작업" description="실제 polling 이전 단계에서 컬럼 구조와 운영 액션 배치를 먼저 맞췄습니다.">
        <AdminJobTable jobs={ingestionJobs} />
      </PageSection>
    </div>
  );
}
