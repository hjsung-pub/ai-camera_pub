import axios, { AxiosError, type AxiosInstance } from 'axios';
import type { ApiError, ApiResponse } from '../types/common';

// 폐쇄망 환경에서 사용할 API 기본 주소 설정
// 환경변수가 없으면 로컬 주소 사용 (폐쇄망 기본값)
const getApiBaseUrl = (): string => {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  
  // 개발 환경에서 환경변수가 설정되었으면 사용
  if (envUrl && envUrl !== 'https://example.com/api') {
    return envUrl;
  }
  
  // 폐쇄망 환경 기본값 (로컬 API 서버)
  return 'http://localhost:3000/api';
};

// Axios 인스턴스를 하나로 통일해서 API 통신 규칙을 공통화합니다.
// 폐쇄망 환경에서는 로컬 또는 폐쇄망 내부 API 서버와 통신합니다.
export const httpClient: AxiosInstance = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 성공/실패 응답을 공통 포맷으로 변환하는 함수입니다.
export const normalizeApiResponse = <T>(payload: unknown): ApiResponse<T> => {
  if (typeof payload === 'object' && payload !== null && 'success' in payload) {
    return payload as ApiResponse<T>;
  }

  return { success: true, data: payload as T };
};

// 에러 응답을 공통 포맷으로 변환하는 함수입니다.
export const normalizeApiError = (error: AxiosError): ApiResponse<never> => {
  const statusCode = error.response?.status;
  const backendMessage =
    typeof error.response?.data === 'object' &&
    error.response?.data !== null &&
    'message' in error.response.data
      ? String((error.response.data as { message?: string }).message)
      : undefined;

  const apiError: ApiError = {
    code: statusCode ? `HTTP_${statusCode}` : 'NETWORK_ERROR',
    message: backendMessage ?? error.message ?? '알 수 없는 오류가 발생했습니다.',
  };

  return { success: false, error: apiError };
};
