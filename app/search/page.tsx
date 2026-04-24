import { CertificationListParams } from "@/lib/api/certifications";
import { DifficultyLevel, QualificationType } from "@/types/api";
import { SearchClient } from "./search-client";

type SearchPageParams = Record<string, string | string[] | undefined>;

function getSingleValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toNumber(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<SearchPageParams> }) {
  const resolvedSearchParams = await searchParams;
  const params: CertificationListParams = {
    q: getSingleValue(resolvedSearchParams.q),
    qualificationType: getSingleValue(resolvedSearchParams.qualificationType) as QualificationType | undefined,
    field: getSingleValue(resolvedSearchParams.field),
    degreeOfDifficulty: getSingleValue(resolvedSearchParams.degreeOfDifficulty) as DifficultyLevel | undefined,
    sort: (getSingleValue(resolvedSearchParams.sort) as CertificationListParams["sort"]) ?? "relevance",
    page: toNumber(getSingleValue(resolvedSearchParams.page), 1),
    size: toNumber(getSingleValue(resolvedSearchParams.size), 20)
  };

  return <SearchClient params={params} />;
}
