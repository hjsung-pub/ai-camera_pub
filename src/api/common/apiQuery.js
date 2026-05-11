import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from './apiRequest';

// React Query를 사용한 API 쿼리 훅
export const useApiQuery = (queryKey, config, options) => {
  return useQuery({
    queryKey,
    queryFn: () => apiRequest(config),
    ...options,
  });
};

// React Query를 사용한 API 뮤테이션 훅
export const useApiMutation = (config, options) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables) => {
      // 뮤테이션에서 변수를 config에 병합할 수 있음
      const mergedConfig = { ...config, data: variables };
      return apiRequest(mergedConfig);
    },
    ...options,
    onSuccess: (data, variables, context) => {
      // 성공 시 쿼리 무효화 등 추가 로직
      options?.onSuccess?.(data, variables, context);
    },
  });
};
