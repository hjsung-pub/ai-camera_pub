import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest, apiUpload } from './apiRequest';

/**
 * 데이터 조회용 React Query 훅
 *
 * 사용 예)
 *   // 기본 조회
 *   const { data, isLoading, error } = useApiQuery(
 *     ['users'],
 *     { method: 'GET', url: '/users' },
 *   );
 *
 *   // 쿼리스트링 파라미터 포함
 *   const { data } = useApiQuery(
 *     ['users', { page, keyword }],
 *     { method: 'GET', url: '/users', params: { page, size: 20, keyword } },
 *   );
 *
 *   // 조건부 호출 (userId가 있을 때만 요청)
 *   const { data } = useApiQuery(
 *     ['user', userId],
 *     { method: 'GET', url: `/users/${userId}` },
 *     { enabled: !!userId },
 *   );
 */
export const useApiQuery = (queryKey, config, options) => {
  return useQuery({
    queryKey,
    queryFn: () => apiRequest(config),
    ...options,
  });
};

/**
 * 데이터 변경용 React Query 훅 (POST / PUT / DELETE)
 *
 * 사용 예)
 *   // POST - 사용자 생성
 *   const createUser = useApiMutation(
 *     { method: 'POST', url: '/users' },
 *     { invalidateKeys: [['users']] },
 *   );
 *   createUser.mutate({ name: '홍길동', email: 'hong@example.com' });
 *
 *   // PUT - 사용자 수정
 *   const updateUser = useApiMutation(
 *     { method: 'PUT', url: `/users/${userId}` },
 *     { invalidateKeys: [['users'], ['user', userId]] },
 *   );
 *   updateUser.mutate({ name: '홍길동 수정' });
 *
 *   // DELETE - 사용자 삭제
 *   const deleteUser = useApiMutation(
 *     { method: 'DELETE', url: `/users/${userId}` },
 *     { invalidateKeys: [['users']] },
 *   );
 *   deleteUser.mutate();
 */
export const useApiMutation = (config, options = {}) => {
  const queryClient = useQueryClient();
  const { invalidateKeys = [], onSuccess, ...restOptions } = options;

  return useMutation({
    mutationFn: (variables) => apiRequest({ ...config, data: variables }),
    ...restOptions,
    onSuccess: (data, variables, context) => {
      // 지정한 쿼리 키를 무효화해 관련 목록을 자동으로 최신 상태로 갱신합니다.
      invalidateKeys.forEach((key) => queryClient.invalidateQueries({ queryKey: key }));
      onSuccess?.(data, variables, context);
    },
  });
};

/**
 * 파일 업로드용 React Query 훅 (multipart/form-data)
 *
 * 사용 예)
 *   // 단일 파일 업로드
 *   const upload = useApiUpload('/images/upload', {
 *     invalidateKeys: [['images']],
 *     onSuccess: (data) => console.log('업로드 완료', data),
 *   });
 *   upload.mutate({ files: selectedFile });
 *
 *   // 다중 파일 + 추가 데이터 업로드
 *   const upload = useApiUpload('/images/upload', {
 *     invalidateKeys: [['images']],
 *   });
 *   upload.mutate({
 *     files: [file1, file2],
 *     fields: { userId: '1', description: '프로필 사진' },
 *   });
 *
 *   // 업로드 상태 활용
 *   const { isPending, isSuccess, isError } = upload;
 */
export const useApiUpload = (url, options = {}) => {
  const queryClient = useQueryClient();
  const { invalidateKeys = [], onSuccess, ...restOptions } = options;

  return useMutation({
    mutationFn: ({ files, fields = {} }) => apiUpload(url, files, fields),
    ...restOptions,
    onSuccess: (data, variables, context) => {
      invalidateKeys.forEach((key) => queryClient.invalidateQueries({ queryKey: key }));
      onSuccess?.(data, variables, context);
    },
  });
};
