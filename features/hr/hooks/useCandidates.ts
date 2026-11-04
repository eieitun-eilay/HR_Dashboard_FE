import { useCommonGetQuery } from "@/common/hooks/useCommonGetQuery";
import { fetchCandidates } from "@/features/hr/services/candidates.service";
import type { CandidateListItem } from "@/features/hr/types";

export function useCandidates() {
  const query = useCommonGetQuery<CandidateListItem[]>({
    queryKey: ["hr", "candidates"],
    queryFn: ({ signal }) => fetchCandidates(signal),
  });

  return {
    data: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
}
