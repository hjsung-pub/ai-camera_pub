// 사용자 정보 조회 API
export const getUserApi = (userId) => ({
  method: 'GET',
  url: `/users/${userId}`,
});

// 사용자 정보 업데이트 API
export const updateUserApi = (userId) => ({
  method: 'PUT',
  url: `/users/${userId}`,
});

// 사용자 목록 조회 API
export const getUsersApi = () => ({
  method: 'GET',
  url: '/users',
});
