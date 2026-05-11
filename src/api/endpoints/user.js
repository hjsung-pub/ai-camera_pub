/**
 * 사용자 API 엔드포인트
 *
 * ─ Hook 방식 (컴포넌트 내부) ─────────────────────────────────────────────
 *
 * [GET - 목록 조회 / 쿼리스트링]
 *   const { data, isLoading } = useApiQuery(
 *     ['users', { page, keyword }],
 *     getUsersApi({ page: 1, size: 20, keyword: '홍길동' }),
 *   );
 *
 * [GET - 단건 조회]
 *   const { data } = useApiQuery(
 *     ['user', userId],
 *     getUserApi(userId),
 *     { enabled: !!userId },
 *   );
 *
 * [POST - 생성 / JSON body]
 *   const createUser = useApiMutation(createUserApi(), {
 *     invalidateKeys: [['users']],
 *   });
 *   createUser.mutate({ name: '홍길동', email: 'hong@example.com', role: 'user' });
 *
 * [PUT - 수정 / JSON body]
 *   const updateUser = useApiMutation(updateUserApi(userId), {
 *     invalidateKeys: [['users'], ['user', userId]],
 *   });
 *   updateUser.mutate({ name: '홍길동 수정' });
 *
 * [DELETE - 삭제]
 *   const deleteUser = useApiMutation(deleteUserApi(userId), {
 *     invalidateKeys: [['users']],
 *   });
 *   deleteUser.mutate();
 *
 * [파일 업로드 - multipart/form-data]
 *   const upload = useApiUpload('/users/profile-image', {
 *     invalidateKeys: [['user', userId]],
 *   });
 *   upload.mutate({ files: selectedFile, fields: { userId } });
 *
 * ─ 직접 호출 방식 (이벤트 핸들러 등) ────────────────────────────────────
 *
 *   const result = await fetchUsers({ page: 1, keyword: '홍길동' });
 *   const result = await fetchUser(userId);
 *   const result = await postUser({ name: '홍길동', email: 'hong@example.com' });
 *   const result = await putUser(userId, { name: '수정' });
 *   const result = await removeUser(userId);
 *   const result = await uploadProfileImage(userId, file);
 */

import { apiDelete, apiGet, apiPost, apiPut, apiUpload } from '../common/apiRequest';

// ── Hook용 config 반환 함수 ──────────────────────────────────────────────

export const getUsersApi = (params = {}) => ({
  method: 'GET',
  url: '/users',
  params, // { page, size, keyword } → 쿼리스트링으로 자동 변환
});

export const getUserApi = (userId) => ({
  method: 'GET',
  url: `/users/${userId}`,
});

export const createUserApi = () => ({
  method: 'POST',
  url: '/users',
});

export const updateUserApi = (userId) => ({
  method: 'PUT',
  url: `/users/${userId}`,
});

export const deleteUserApi = (userId) => ({
  method: 'DELETE',
  url: `/users/${userId}`,
});

// ── 직접 호출 함수 ───────────────────────────────────────────────────────

export const fetchUsers = (params = {}) =>
  apiGet('/users', params);
// GET /users?page=1&size=20&keyword=홍길동

export const fetchUser = (userId) =>
  apiGet(`/users/${userId}`);

export const postUser = (data) =>
  apiPost('/users', data);
// body: { name, email, role, ... }

export const putUser = (userId, data) =>
  apiPut(`/users/${userId}`, data);

export const removeUser = (userId) =>
  apiDelete(`/users/${userId}`);

export const uploadProfileImage = (userId, file) =>
  apiUpload('/users/profile-image', file, { userId });
// multipart: file(file) + userId(field)
