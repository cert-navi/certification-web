"use client";

import { FormEvent, useEffect, useState } from "react";
import { AuthRequiredPanel } from "@/components/auth/auth-required-panel";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/ui/state-panel";
import { SurfaceCard } from "@/components/ui/surface-card";
import { useProfile, useUpdateProfile } from "@/hooks/use-profile";
import { useRoadmaps } from "@/hooks/use-roadmaps";
import { formatDateTime } from "@/lib/utils/format";
import { useAuthStore } from "@/stores/auth-store";

const inputClass =
  "h-11 rounded-2xl border border-[var(--color-line)] bg-white px-3 text-sm text-[var(--color-ink)] outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10";

export function MyClient() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const { data, isError, isLoading, refetch } = useProfile();
  const { data: roadmapsData, isLoading: isRoadmapsLoading, isError: isRoadmapsError } = useRoadmaps();
  const updateProfile = useUpdateProfile();
  const profile = data?.item;
  const recentRoadmaps = roadmapsData?.items.slice(0, 3) ?? [];
  const [major, setMajor] = useState("");
  const [targetJob, setTargetJob] = useState("");
  const [region, setRegion] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [webPushEnabled, setWebPushEnabled] = useState(true);

  useEffect(() => {
    if (!profile) {
      return;
    }

    setMajor(profile.major ?? "");
    setTargetJob(profile.targetJob ?? "");
    setRegion(profile.region ?? "");
    setAlertEmail(profile.alertEmail ?? "");
    setWebPushEnabled(profile.webPushEnabled);
  }, [profile]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile.mutate({
      major,
      targetJob,
      region,
      alertEmail,
      webPushEnabled
    });
  };

  if (!hasHydrated) {
    return <StatePanel tone="loading" title="로그인 상태를 확인하는 중입니다" description="내 프로필을 불러오기 전에 세션을 확인하고 있습니다." />;
  }

  if (!isAuthenticated) {
    return (
      <AuthRequiredPanel
        title="내 프로필은 로그인 후 사용할 수 있습니다"
        description="전공, 희망 직무, 지역, 알림 이메일을 계정 기준으로 저장하려면 먼저 로그인해주세요."
      />
    );
  }

  if (isLoading) {
    return <StatePanel tone="loading" title="프로필을 불러오는 중입니다" description="추천과 알림 설정에 사용할 정보를 확인하고 있습니다." />;
  }

  if (isError) {
    return (
      <StatePanel
        tone="error"
        title="프로필을 불러오지 못했습니다"
        description="백엔드 서버가 실행 중인지 확인한 뒤 다시 시도해주세요."
        actionLabel="다시 시도"
        onAction={() => void refetch()}
      />
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <PageSection eyebrow="Profile" title="내 프로필" description="추천 입력값과 알림 선호를 실제 API에 저장합니다.">
        <SurfaceCard className="p-5 md:p-6" variant="default">
          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
              전공
              <input className={inputClass} value={major} onChange={(event) => setMajor(event.target.value)} placeholder="예: 전기공학" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
              희망 직무
              <input
                className={inputClass}
                value={targetJob}
                onChange={(event) => setTargetJob(event.target.value)}
                placeholder="예: 전기설비 엔지니어"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
              지역
              <input className={inputClass} value={region} onChange={(event) => setRegion(event.target.value)} placeholder="예: 서울" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-[var(--color-ink)]">
              알림 이메일
              <input
                className={inputClass}
                type="email"
                value={alertEmail}
                onChange={(event) => setAlertEmail(event.target.value)}
                placeholder="demo@certnavi.kr"
              />
            </label>
            <label className="flex items-center gap-3 rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-sm font-semibold text-[var(--color-ink)] md:col-span-2">
              <input
                className="h-4 w-4 accent-[var(--color-accent)]"
                checked={webPushEnabled}
                type="checkbox"
                onChange={(event) => setWebPushEnabled(event.target.checked)}
              />
              웹 알림 사용
            </label>
            <div className="md:col-span-2">
              <Button type="submit" disabled={updateProfile.isPending}>
                {updateProfile.isPending ? "저장 중" : "프로필 저장"}
              </Button>
            </div>
          </form>
        </SurfaceCard>
      </PageSection>

      <PageSection eyebrow="Summary" title="설정 요약" description="현재 저장된 프로필과 알림 선호를 요약합니다.">
        <div className="space-y-4">
          <SurfaceCard className="p-5" variant="default">
            <p className="text-sm text-[var(--color-slate-500)]">사용자</p>
            <p className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{profile?.userId ?? "demo-user"}</p>
          </SurfaceCard>
          <SurfaceCard className="p-5" variant="default">
            <p className="text-sm text-[var(--color-slate-500)]">푸시 사용</p>
            <p className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{webPushEnabled ? "활성" : "비활성"}</p>
          </SurfaceCard>
          <SurfaceCard className="p-5" variant="soft">
            <p className="text-sm text-[var(--color-slate-500)]">최근 생성한 로드맵</p>
            {isRoadmapsLoading ? (
              <p className="mt-2 text-sm text-[var(--color-slate-700)]">로드맵을 불러오는 중입니다.</p>
            ) : null}
            {isRoadmapsError ? (
              <p className="mt-2 text-sm text-[#b42318]">로드맵을 불러오지 못했습니다.</p>
            ) : null}
            {!isRoadmapsLoading && !isRoadmapsError && recentRoadmaps.length === 0 ? (
              <p className="mt-2 text-sm text-[var(--color-slate-700)]">아직 저장한 로드맵이 없습니다.</p>
            ) : null}
            {recentRoadmaps.length > 0 ? (
              <div className="mt-3 space-y-3">
                {recentRoadmaps.map((roadmap) => (
                  <div key={roadmap.id} className="rounded-2xl bg-white px-4 py-3 ring-1 ring-[var(--color-line)]">
                    <p className="text-sm font-semibold text-[var(--color-ink)]">{roadmap.title}</p>
                    <p className="mt-1 text-xs text-[var(--color-slate-500)]">{formatDateTime(roadmap.createdAt)}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </SurfaceCard>
        </div>
      </PageSection>
    </div>
  );
}
