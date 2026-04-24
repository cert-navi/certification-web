"use client";

import { useQuery } from "@tanstack/react-query";
import { getCertificationDetail } from "@/lib/api/certifications";
import { queryKeys } from "@/lib/query/keys";

export function useCertificationDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.certificationDetail(id),
    queryFn: () => getCertificationDetail(id),
    enabled: Boolean(id)
  });
}
