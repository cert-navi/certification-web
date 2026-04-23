import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";

export function PageSection({
  title,
  description,
  eyebrow,
  children
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <SurfaceCard className="p-6 md:p-7" variant="default">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} className="mb-6" />
      {children}
    </SurfaceCard>
  );
}
