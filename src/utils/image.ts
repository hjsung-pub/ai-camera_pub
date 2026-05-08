// 이미지 관련 유틸리티 함수들

/**
 * 이미지 파일을 Base64로 변환합니다.
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * 이미지 URL을 Base64로 변환합니다.
 */
export const urlToBase64 = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return fileToBase64(blob as File);
};

/**
 * 이미지 크기를 조정합니다.
 */
export const resizeImage = (
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1080,
  quality: number = 0.8
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Canvas context를 생성할 수 없습니다.'));
      return;
    }

    img.onload = () => {
      let { width, height } = img;

      // 비율 유지하며 크기 조정
      if (width > height) {
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('이미지 압축에 실패했습니다.'));
          }
        },
        file.type,
        quality
      );
    };

    img.onerror = () => reject(new Error('이미지를 로드할 수 없습니다.'));
    img.src = URL.createObjectURL(file);
  });
};

/**
 * 이미지 방향을 올바르게 조정합니다 (EXIF 데이터 기반).
 */
export const correctImageOrientation = (file: File): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    // EXIF 라이브러리가 필요하지만, 간단한 구현을 위해 기본적으로 원본 반환
    // 실제로는 exif-js 등의 라이브러리를 사용해야 함
    resolve(file);
  });
};

/**
 * 이미지 포맷을 변환합니다.
 */
export const convertImageFormat = (
  file: File,
  targetFormat: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/jpeg',
  quality: number = 0.8
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Canvas context를 생성할 수 없습니다.'));
      return;
    }

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('포맷 변환에 실패했습니다.'));
          }
        },
        targetFormat,
        quality
      );
    };

    img.onerror = () => reject(new Error('이미지를 로드할 수 없습니다.'));
    img.src = URL.createObjectURL(file);
  });
};

/**
 * 이미지의 기본 정보를 추출합니다.
 */
export const getImageInfo = (file: File): Promise<{
  width: number;
  height: number;
  size: number;
  type: string;
}> => {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      resolve({
        width: img.width,
        height: img.height,
        size: file.size,
        type: file.type,
      });
    };

    img.onerror = () => reject(new Error('이미지 정보를 추출할 수 없습니다.'));
    img.src = URL.createObjectURL(file);
  });
};