import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

type MutationFn<TData, TResponse> = (
  data: TData
) => Promise<TResponse>;

interface CommonMutationProps<TData, TResponse> {
  mutationFn: MutationFn<TData, TResponse>;
  mutationKey?: readonly unknown[];
  onSuccess?: (response: TResponse, variables: TData) => void;
  onError?: (error: unknown) => void;
}

export function useCommonMutation<TData, TResponse>({
  mutationFn,
  mutationKey,
  onSuccess,
  onError,
}: CommonMutationProps<TData, TResponse>) {
  return useMutation<TResponse, AxiosError, TData>({
    mutationKey,
    mutationFn,

    onSuccess: (response, variables) => {
      onSuccess?.(response, variables);
    },

    onError: (error) => {
      console.error("Mutation error:", error);
      onError?.(error);
    },
  });
}