// 공통 API 응답 형태입니다.
export interface ApiError {
  code: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

// 공통 페이지 상태 타입입니다.
export type PageStateMap = Record<string, Record<string, unknown>>;