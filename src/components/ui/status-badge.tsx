import { Badge } from "@/components/ui/badge";

type StatusTone = "ok" | "warning" | "error" | "official" | "cached" | "live" | "batch";

const variantByTone: Record<StatusTone, "success" | "warning" | "danger" | "official" | "neutral" | "accent"> = {
  ok: "success",
  warning: "warning",
  error: "danger",
  official: "official",
  cached: "neutral",
  live: "success",
  batch: "accent"
};

export function StatusBadge({
  tone,
  children
}: {
  tone: StatusTone;
  children: React.ReactNode;
}) {
  return <Badge variant={variantByTone[tone]}>{children}</Badge>;
}
