// 파일 관련 유틸리티 함수들

/**
 * 파일 확장자를 추출합니다.
 */
export const getFileExtension = (filename: string): string => {
  const lastDotIndex = filename.lastIndexOf('.');
  return lastDotIndex !== -1 ? filename.substring(lastDotIndex + 1).toLowerCase() : '';
};

/**
 * 파일 이름에서 확장자를 제외한 부분을 반환합니다.
 */
export const getFileNameWithoutExtension = (filename: string): string => {
  const lastDotIndex = filename.lastIndexOf('.');
  return lastDotIndex !== -1 ? filename.substring(0, lastDotIndex) : filename;
};

/**
 * 파일이 이미지인지 확인합니다.
 */
export const isImageFile = (filename: string): boolean => {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
  const ext = getFileExtension(filename);
  return imageExtensions.includes(ext);
};

/**
 * 파일이 비디오인지 확인합니다.
 */
export const isVideoFile = (filename: string): boolean => {
  const videoExtensions = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm', 'mkv'];
  const ext = getFileExtension(filename);
  return videoExtensions.includes(ext);
};

/**
 * 파일 크기를 확인하고 제한을 체크합니다.
 */
export const validateFileSize = (
  file: File,
  maxSizeInMB: number = 10
): { isValid: boolean; message?: string } => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

  if (file.size > maxSizeInBytes) {
    return {
      isValid: false,
      message: `파일 크기가 ${maxSizeInMB}MB를 초과합니다. (${formatFileSize(file.size)})`,
    };
  }

  return { isValid: true };
};

/**
 * 파일 타입을 확인합니다.
 */
export const validateFileType = (
  file: File,
  allowedTypes: string[]
): { isValid: boolean; message?: string } => {
  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      message: `지원하지 않는 파일 형식입니다. 허용 형식: ${allowedTypes.join(', ')}`,
    };
  }

  return { isValid: true };
};

/**
 * 파일 이름을 안전하게 만듭니다 (특수문자 제거).
 */
export const sanitizeFileName = (filename: string): string => {
  return filename.replace(/[^a-zA-Z0-9가-힣._-]/g, '_');
};

/**
 * 고유한 파일 이름을 생성합니다.
 */
export const generateUniqueFileName = (originalName: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  const extension = getFileExtension(originalName);
  const nameWithoutExt = getFileNameWithoutExtension(originalName);

  return `${nameWithoutExt}_${timestamp}_${random}.${extension}`;
};

// number.ts의 formatFileSize를 import하기 위해 임시로 정의
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
};