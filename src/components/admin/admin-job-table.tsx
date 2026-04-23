import { IngestionJob } from "@/types/api";
import { StatusBadge } from "@/components/ui/status-badge";

export function AdminJobTable({ jobs }: { jobs: IngestionJob[] }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-white shadow-[var(--shadow-panel)]">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[var(--color-surface)] text-[var(--color-slate-600)]">
            <tr>
              <th className="px-4 py-3 font-semibold">소스</th>
              <th className="px-4 py-3 font-semibold">모드</th>
              <th className="px-4 py-3 font-semibold">상태</th>
              <th className="px-4 py-3 font-semibold">생성 시각</th>
              <th className="px-4 py-3 font-semibold">요약</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-t border-[var(--color-line)]">
                <td className="px-4 py-3">{job.sourceCode}</td>
                <td className="px-4 py-3">{job.mode}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone={job.status === "succeeded" ? "ok" : job.status === "running" ? "warning" : "error"}>
                    {job.statusLabel}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3">{job.createdAt}</td>
                <td className="px-4 py-3">{job.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
