import { httpClient, normalizeError, normalizeResponse } from './httpClient';

/**
 * 공통 API 요청 함수 (베이스)
 * 반환값: { success: true, data } | { success: false, error: { code, message } }
 */
export const apiRequest = async (config) => {
  try {
    const response = await httpClient.request(config);
    return normalizeResponse(response.data);
  } catch (error) {
    return normalizeError(error);
  }
};

/**
 * GET 요청
 * params 객체를 자동으로 쿼리스트링으로 변환합니다.
 *
 * 사용 예)
 *   apiGet('/users')
 *   apiGet('/users', { page: 1, size: 20, keyword: '홍길동' })
 *   → GET /users?page=1&size=20&keyword=홍길동
 */
export const apiGet = (url, params = {}, config = {}) =>
  apiRequest({ method: 'GET', url, params, ...config });

/**
 * POST 요청 - data를 JSON body로 전송
 *
 * 사용 예)
 *   apiPost('/users', { name: '홍길동', email: 'hong@example.com' })
 *   apiPost('/auth/login', { email: 'hong@example.com', password: '1234' })
 */
export const apiPost = (url, data = {}, config = {}) =>
  apiRequest({ method: 'POST', url, data, ...config });

/**
 * PUT 요청 - data를 JSON body로 전송
 *
 * 사용 예)
 *   apiPut('/users/1', { name: '홍길동 수정' })
 */
export const apiPut = (url, data = {}, config = {}) =>
  apiRequest({ method: 'PUT', url, data, ...config });

/**
 * DELETE 요청
 *
 * 사용 예)
 *   apiDelete('/users/1')
 */
export const apiDelete = (url, config = {}) =>
  apiRequest({ method: 'DELETE', url, ...config });

/**
 * 파일 업로드 - multipart/form-data 전송
 *
 * @param {string} url - 업로드 엔드포인트
 * @param {File | File[]} files - 업로드할 파일 (단일 또는 다중)
 * @param {object} fields - 파일과 함께 보낼 추가 데이터 (JSON → 각 필드로 자동 변환)
 *
 * 사용 예)
 *   // 단일 파일
 *   apiUpload('/images/upload', file)
 *
 *   // 다중 파일
 *   apiUpload('/images/upload', [file1, file2])
 *
 *   // 파일 + 추가 데이터
 *   apiUpload('/images/upload', file, { userId: '1', description: '프로필 사진' })
 */
export const apiUpload = (url, files, fields = {}, config = {}) => {
  const formData = new FormData();

  // 파일 추가 (다중이면 files[], 단일이면 file)
  if (Array.isArray(files)) {
    files.forEach((file) => formData.append('files', file));
  } else {
    formData.append('file', files);
  }

  // 추가 필드: 객체/배열은 JSON 문자열로, 원시값은 그대로 변환
  Object.entries(fields).forEach(([key, value]) => {
    formData.append(
      key,
      typeof value === 'object' ? JSON.stringify(value) : String(value),
    );
  });

  return apiRequest({
    method: 'POST',
    url,
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
    ...config,
  });
};
