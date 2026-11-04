import {
  useQuery,
  UseQueryOptions,
  QueryKey,
} from "@tanstack/react-query";

interface CommonGetQueryProps<TData> {
  queryKey: QueryKey;
  queryFn: (context: {
    signal?: AbortSignal;
  }) => Promise<TData>;
  enabled?: boolean;
  options?: Omit<
    UseQueryOptions<TData>,
    "queryKey" | "queryFn"
  >;
}

export function useCommonGetQuery<TData>({
  queryKey,
  queryFn,
  enabled = true,
  options,
}: CommonGetQueryProps<TData>) {
  return useQuery<TData>({
    queryKey,
    queryFn: ({ signal }) => queryFn({ signal }),
    enabled,
    ...options,
  });
}