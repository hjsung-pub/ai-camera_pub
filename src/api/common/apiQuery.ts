import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { apiRequest } from './apiRequest';
import type { ApiResponse } from '../types/common';
import type { AxiosRequestConfig } from 'axios';

// React Query를 사용한 API 쿼리 훅
export const useApiQuery = <T>(
  queryKey: string[],
  config: AxiosRequestConfig,
  options?: Omit<UseQueryOptions<ApiResponse<T>, Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey,
    queryFn: () => apiRequest<T>(config),
    ...options,
  });
};

// React Query를 사용한 API 뮤테이션 훅
export const useApiMutation = <TData, TVariables>(
  config: AxiosRequestConfig,
  options?: UseMutationOptions<ApiResponse<TData>, Error, TVariables>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: TVariables) => {
      // 뮤테이션에서 변수를 config에 병합할 수 있음
      const mergedConfig = { ...config, data: variables };
      return apiRequest<TData>(mergedConfig);
    },
    ...options,
    onSuccess: (data, variables, context, mutationContext) => {
      // 성공 시 쿼리 무효화 등 추가 로직
      options?.onSuccess?.(data, variables, context, mutationContext);
    },
  });
};