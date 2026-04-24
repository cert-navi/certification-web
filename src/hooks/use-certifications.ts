"use client";

import { useQuery } from "@tanstack/react-query";
import { CertificationListParams, getCertifications } from "@/lib/api/certifications";
import { queryKeys } from "@/lib/query/keys";

export function useCertifications(params: CertificationListParams = {}) {
  return useQuery({
    queryKey: queryKeys.certifications(params),
    queryFn: () => getCertifications(params)
  });
}
