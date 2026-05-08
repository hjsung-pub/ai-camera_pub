// 숫자 관련 유틸리티 함수들

/**
 * 숫자에 천 단위 콤마를 추가합니다.
 */
export const formatNumberWithCommas = (num: number): string => {
  return num.toLocaleString('ko-KR');
};

/**
 * 숫자를 한국 통화 형식으로 포맷팅합니다.
 */
export const formatCurrency = (amount: number, currency: string = 'KRW'): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
  }).format(amount);
};

/**
 * 숫자를 백분율로 포맷팅합니다.
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * 숫자를 지정된 소수점 자리까지 포맷팅합니다.
 */
export const formatDecimal = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};

/**
 * 파일 크기(바이트)를 사람이 읽기 쉬운 형식으로 변환합니다.
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
};