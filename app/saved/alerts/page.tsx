import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { alerts } from "@/fixtures/certifications";

export default function AlertsPage() {
  const hasAlerts = alerts.length > 0;

  return (
    <PageSection
      eyebrow="Alerts"
      title="알림 관리"
      description="생성/수정/삭제는 다음 단계에서 붙일 수 있도록 카드와 액션 영역을 먼저 만들었습니다."
    >
      {hasAlerts ? (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <SurfaceCard key={alert.id} className="p-5" variant="default">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge tone="official">{alert.alertTypeLabel}</StatusBadge>
                    <StatusBadge tone="ok">{alert.channelLabel}</StatusBadge>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{alert.certificationName}</h2>
                  <p className="mt-1 text-sm text-[var(--color-slate-600)]">{alert.minutesBefore}분 전 알림 · 활성 상태</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="primary" size="sm">
                    수정 준비
                  </Button>
                  <Button variant="secondary" size="sm">
                    비활성화 준비
                  </Button>
                </div>
              </div>
            </SurfaceCard>
          ))}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface)] p-4 text-sm leading-6 text-[var(--color-slate-600)]">
            다음 단계에서는 생성/수정/삭제를 시트 또는 모달 흐름으로 연결하고, enabled 토글과 리드타임 조정을 이 영역에서 다루게 됩니다.
          </div>
        </div>
      ) : (
        <StatePanel
          title="설정된 알림이 없습니다"
          description="관심 자격증에 대한 접수 시작, 시험일, 결과 발표 알림을 이 화면에서 관리하게 됩니다."
          actionHref="/search"
          actionLabel="자격증 탐색하기"
        />
      )}
    </PageSection>
  );
}
