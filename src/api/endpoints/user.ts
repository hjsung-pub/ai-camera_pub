import type { User } from '../types/user';

// 사용자 정보 조회 API
export const getUserApi = (userId: string) => ({
  method: 'GET' as const,
  url: `/users/${userId}`,
});

// 사용자 정보 업데이트 API
export const updateUserApi = (userId: string) => ({
  method: 'PUT' as const,
  url: `/users/${userId}`,
});

// 사용자 목록 조회 API
export const getUsersApi = () => ({
  method: 'GET' as const,
  url: '/users',
});