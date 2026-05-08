// 유효성 검사 관련 유틸리티 함수들

/**
 * 이메일 주소 유효성을 검사합니다.
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * 전화번호 유효성을 검사합니다 (한국 형식).
 */
export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^01[016789]-?[^0][0-9]{2,3}-?[0-9]{3,4}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * 비밀번호 강도를 검사합니다.
 */
export const validatePasswordStrength = (password: string): {
  isValid: boolean;
  score: number;
  message: string;
} => {
  let score = 0;
  let message = '';

  if (password.length >= 8) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score < 3) {
    message = '약한 비밀번호입니다. 대소문자, 숫자, 특수문자를 포함해주세요.';
  } else if (score < 4) {
    message = '보통 수준의 비밀번호입니다.';
  } else {
    message = '강력한 비밀번호입니다.';
  }

  return {
    isValid: score >= 3,
    score,
    message,
  };
};

/**
 * 필수 입력값을 검사합니다.
 */
export const isRequired = (value: any): boolean => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};

/**
 * 문자열 길이를 검사합니다.
 */
export const validateLength = (
  value: string,
  min: number = 0,
  max: number = Infinity
): { isValid: boolean; message?: string } => {
  const length = value.length;

  if (length < min) {
    return {
      isValid: false,
      message: `최소 ${min}자 이상 입력해주세요.`,
    };
  }

  if (length > max) {
    return {
      isValid: false,
      message: `최대 ${max}자까지 입력 가능합니다.`,
    };
  }

  return { isValid: true };
};

/**
 * 숫자 범위를 검사합니다.
 */
export const validateRange = (
  value: number,
  min: number = -Infinity,
  max: number = Infinity
): { isValid: boolean; message?: string } => {
  if (value < min) {
    return {
      isValid: false,
      message: `최소값은 ${min}입니다.`,
    };
  }

  if (value > max) {
    return {
      isValid: false,
      message: `최대값은 ${max}입니다.`,
    };
  }

  return { isValid: true };
};

/**
 * URL 유효성을 검사합니다.
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * 한글만 포함되어 있는지 검사합니다.
 */
export const isKoreanOnly = (text: string): boolean => {
  const koreanRegex = /^[가-힣\s]+$/;
  return koreanRegex.test(text);
};

/**
 * 영문만 포함되어 있는지 검사합니다.
 */
export const isEnglishOnly = (text: string): boolean => {
  const englishRegex = /^[a-zA-Z\s]+$/;
  return englishRegex.test(text);
};