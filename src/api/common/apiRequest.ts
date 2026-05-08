import type { AxiosRequestConfig } from 'axios';
import { httpClient, normalizeApiError, normalizeApiResponse } from './httpClient';
import type { ApiResponse } from '../types/common';

// API 요청/응답 성공-실패를 한 곳에서 처리하는 공통 요청 함수입니다.
export const apiRequest = async <T>(config: AxiosRequestConfig): Promise<ApiResponse<T>> => {
  try {
    const response = await httpClient.request(config);
    return normalizeApiResponse<T>(response.data);
  } catch (error) {
    return normalizeApiError(error as never);
  }
};
