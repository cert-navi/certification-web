import { StatePanel } from "@/components/ui/state-panel";

export function AuthRequiredPanel({
  title = "로그인이 필요합니다",
  description = "저장한 자격증, 알림, 프로필은 로그인 후 사용자별로 안전하게 관리됩니다."
}: {
  title?: string;
  description?: string;
}) {
  return (
    <StatePanel
      title={title}
      description={description}
      actionHref="/login"
      actionLabel="로그인하기"
    />
  );
}
