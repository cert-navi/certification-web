import { AppHeader } from "@/components/layout/app-header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { SideRail } from "@/components/layout/side-rail";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <div className="mx-auto flex max-w-[1520px] gap-5 px-4 pb-28 pt-6 md:px-6 xl:px-8 2xl:px-10">
        <div className="hidden xl:block xl:w-[264px] xl:shrink-0">
          <SideRail />
        </div>
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1180px]">{children}</div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
