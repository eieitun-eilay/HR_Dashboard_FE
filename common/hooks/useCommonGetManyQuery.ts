import {
  useQuery,
  UseQueryOptions,
  QueryKey,
} from "@tanstack/react-query";

export interface MetaPaginationInterface {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<TData> {
  data: TData[];
  page: MetaPaginationInterface;
}

interface CommonGetManyQueryProps<TData> {
  queryKey: QueryKey;

  queryFn: (context: {
    signal?: AbortSignal;
  }) => Promise<PaginatedResponse<TData>>;

  enabled?: boolean;

  options?: Omit<
    UseQueryOptions<PaginatedResponse<TData>>,
    "queryKey" | "queryFn"
  >;
}

export function useCommonGetManyQuery<TData>({
  queryKey,
  queryFn,
  enabled = true,
  options,
}: CommonGetManyQueryProps<TData>) {
  const query = useQuery<PaginatedResponse<TData>>({
    queryKey,
    queryFn: ({ signal }) => queryFn({ signal }),
    enabled,
    ...options,
  });

  return {
    data: query.data?.data ?? [],
    meta: query.data?.page,
    isLoading: query.isLoading,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isFetching: query.isFetching,
    refetch: query.refetch,
  };
}