import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const httpClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: 토큰 자동 주입
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// 응답 인터셉터: 공통 에러 처리
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 인증 만료 시 로그인 페이지로 이동 등 처리
      localStorage.removeItem('access_token');
    }
    return Promise.reject(error);
  },
);

// 서버 응답을 공통 포맷 { success, data } 으로 정규화합니다.
export const normalizeResponse = (data) => {
  if (typeof data === 'object' && data !== null && 'success' in data) {
    return data;
  }
  return { success: true, data };
};

// axios 에러를 공통 포맷 { success, error: { code, message } } 으로 정규화합니다.
export const normalizeError = (error) => {
  const status = error.response?.status;
  const message =
    error.response?.data?.message ?? error.message ?? '알 수 없는 오류가 발생했습니다.';

  return {
    success: false,
    error: {
      code: status ? `HTTP_${status}` : 'NETWORK_ERROR',
      message,
    },
  };
};
