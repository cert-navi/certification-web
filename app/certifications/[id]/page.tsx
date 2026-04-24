import { CertificationDetailClient } from "./detail-client";

export default async function CertificationDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  return <CertificationDetailClient id={resolvedParams.id} />;
}
