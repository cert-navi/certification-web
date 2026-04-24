"use client";

import { FormEvent, useState } from "react";
import { AuthRequiredPanel } from "@/components/auth/auth-required-panel";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useCertifications } from "@/hooks/use-certifications";
import { useAlerts, useCreateAlert, useDeleteAlert, useUpdateAlert } from "@/hooks/use-alerts";
import { useAuthStore } from "@/stores/auth-store";
import { AlertChannel, AlertType, LeadTimeUnit } from "@/types/api";

const alertTypeOptions: Array<{ value: AlertType; label: string }> = [
  { value: "APPLICATION_OPEN", label: "접수 시작" },
  { value: "APPLICATION_CLOSE", label: "접수 마감" },
  { value: "EXAM_DATE", label: "시험일" },
  { value: "RESULT_ANNOUNCEMENT", label: "결과 발표" }
];

const channelOptions: Array<{ value: AlertChannel; label: string }> = [
  { value: "WEB", label: "웹" },
  { value: "EMAIL", label: "이메일" }
];

const leadTimeUnitOptions: Array<{ value: LeadTimeUnit; label: string }> = [
  { value: "MINUTE", label: "분" },
  { value: "HOUR", label: "시간" },
  { value: "DAY", label: "일" }
];

const inputClass =
  "h-11 rounded-2xl border border-[var(--color-line)] bg-white px-3 text-sm text-[var(--color-ink)] outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

export function AlertsClient() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return <StatePanel tone="loading" title="로그인 상태를 확인하는 중입니다" description="알림 목록을 불러오기 전에 세션을 확인하고 있습니다." />;
  }

  if (!isAuthenticated) {
    return (
      <AuthRequiredPanel
        title="알림 관리는 로그인 후 사용할 수 있습니다"
        description="접수 시작, 시험일, 결과 발표 알림을 계정 기준으로 저장하려면 로그인해주세요."
      />
    );
  }

  return <AlertsManager />;
}

function AlertsManager() {
  const { data, isError, isLoading, refetch } = useAlerts();
  const { data: certificationsData } = useCertifications({ size: 50 });
  const createAlert = useCreateAlert();
  const updateAlert = useUpdateAlert();
  const deleteAlert = useDeleteAlert();
  const certifications = certificationsData?.items ?? [];
  const alerts = data?.items ?? [];
  const [certificationId, setCertificationId] = useState("electrical-engineer");
  const [alertType, setAlertType] = useState<AlertType>("APPLICATION_OPEN");
  const [channel, setChannel] = useState<AlertChannel>("WEB");
  const [leadTimeValue, setLeadTimeValue] = useState(1);
  const [leadTimeUnit, setLeadTimeUnit] = useState<LeadTimeUnit>("DAY");
  const isMutating = createAlert.isPending || updateAlert.isPending || deleteAlert.isPending;

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createAlert.mutate({
      certificationId,
      alertType,
      channel,
      leadTimeValue,
      leadTimeUnit,
      enabled: true
    });
  };

  return (
    <PageSection
      eyebrow="Alerts"
      title="알림 관리"
      description="로그인한 사용자 기준으로 접수, 시험일, 결과 발표 알림을 실제 API와 연결했습니다."
    >
      <SurfaceCard className="mb-5 p-5" variant="soft">
        <form className="grid gap-3 lg:grid-cols-[1.2fr_1fr_0.8fr_0.7fr_0.7fr_auto] lg:items-end" onSubmit={handleCreate}>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            자격증
            <select className={inputClass} value={certificationId} onChange={(event) => setCertificationId(event.target.value)}>
              {certifications.map((certification) => (
                <option key={certification.id} value={certification.id}>
                  {certification.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            알림 유형
            <select className={inputClass} value={alertType} onChange={(event) => setAlertType(event.target.value as AlertType)}>
              {alertTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            채널
            <select className={inputClass} value={channel} onChange={(event) => setChannel(event.target.value as AlertChannel)}>
              {channelOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            리드타임
            <input
              className={inputClass}
              min={1}
              type="number"
              value={leadTimeValue}
              onChange={(event) => setLeadTimeValue(Math.max(1, Number(event.target.value)))}
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
            단위
            <select className={inputClass} value={leadTimeUnit} onChange={(event) => setLeadTimeUnit(event.target.value as LeadTimeUnit)}>
              {leadTimeUnitOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" disabled={isMutating || certifications.length === 0}>
            알림 추가
          </Button>
        </form>
      </SurfaceCard>

      {isLoading ? (
        <StatePanel tone="loading" title="알림 목록을 불러오는 중입니다" description="설정된 자격증 알림을 확인하고 있습니다." />
      ) : null}

      {isError ? (
        <StatePanel
          tone="error"
          title="알림 목록을 불러오지 못했습니다"
          description="백엔드 서버가 실행 중인지 확인한 뒤 다시 시도해주세요."
          actionLabel="다시 시도"
          onAction={() => void refetch()}
        />
      ) : null}

      {!isLoading && !isError && alerts.length > 0 ? (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <SurfaceCard key={alert.id} className="p-5" variant="default">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge tone="official">{alert.alertTypeLabel}</StatusBadge>
                    <StatusBadge tone="ok">{alert.channelLabel}</StatusBadge>
                    <StatusBadge tone={alert.enabled ? "ok" : "warning"}>{alert.enabled ? "활성" : "비활성"}</StatusBadge>
                  </div>
                  <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]">{alert.certificationName}</h2>
                  <p className="mt-1 text-sm text-[var(--color-slate-600)]">{alert.leadTimeLabel} 알림</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={isMutating}
                    onClick={() => updateAlert.mutate({ alertId: alert.id, payload: { enabled: !alert.enabled } })}
                  >
                    {alert.enabled ? "비활성화" : "활성화"}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={isMutating}
                    onClick={() =>
                      updateAlert.mutate({
                        alertId: alert.id,
                        payload: {
                          leadTimeValue: alert.leadTimeValue + 1,
                          leadTimeUnit: alert.leadTimeUnit
                        }
                      })
                    }
                  >
                    1단위 늘리기
                  </Button>
                  <Button variant="secondary" size="sm" disabled={isMutating} onClick={() => deleteAlert.mutate(alert.id)}>
                    삭제
                  </Button>
                </div>
              </div>
            </SurfaceCard>
          ))}
        </div>
      ) : null}

      {!isLoading && !isError && alerts.length === 0 ? (
        <StatePanel
          title="설정된 알림이 없습니다"
          description="관심 자격증에 대한 접수 시작, 시험일, 결과 발표 알림을 이 화면에서 관리할 수 있습니다."
          actionHref="/search"
          actionLabel="자격증 탐색하기"
        />
      ) : null}
    </PageSection>
  );
}
