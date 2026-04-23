import { PageSection } from "@/components/layout/page-section";
import { SurfaceCard } from "@/components/ui/surface-card";
import { userProfile } from "@/fixtures/certifications";

export default function MyPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <PageSection eyebrow="Profile" title="내 프로필" description="추천 입력값과 알림 선호를 한 곳에서 관리할 수 있게 준비했습니다.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["전공", userProfile.major],
            ["목표 직무", userProfile.targetJob],
            ["지역", userProfile.region],
            ["알림 이메일", userProfile.alertEmail]
          ].map(([label, value]) => (
            <SurfaceCard key={label} className="p-5" variant="default">
              <p className="text-sm text-[var(--color-slate-500)]">{label}</p>
              <p className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{value}</p>
            </SurfaceCard>
          ))}
        </div>
      </PageSection>
      <PageSection eyebrow="Summary" title="설정 요약" description="실제 저장 연동 전 단계의 우측 보조 패널입니다.">
        <div className="space-y-4">
          <SurfaceCard className="p-5" variant="default">
            <p className="text-sm text-[var(--color-slate-500)]">푸시 사용</p>
            <p className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{userProfile.pushEnabled ? "활성" : "비활성"}</p>
          </SurfaceCard>
          <SurfaceCard className="p-5" variant="soft">
            <p className="text-sm text-[var(--color-slate-500)]">최근 로드맵</p>
            <p className="mt-2 text-sm text-[var(--color-slate-700)]">전기기사 → 전기공사기사 → 소방설비기사</p>
          </SurfaceCard>
        </div>
      </PageSection>
    </div>
  );
}
