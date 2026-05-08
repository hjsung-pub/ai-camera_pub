// 디바이스 및 브라우저 관련 유틸리티 함수들

/**
 * 현재 브라우저 정보를 반환합니다.
 */
export const getBrowserInfo = (): {
  name: string;
  version: string;
  isMobile: boolean;
  isIOS: boolean;
  isAndroid: boolean;
} => {
  const userAgent = navigator.userAgent;

  const isIOS = /iPad|iPhone|iPod/.test(userAgent);
  const isAndroid = /Android/.test(userAgent);
  const isMobile = /Mobi|Android/i.test(userAgent);

  let name = 'Unknown';
  let version = 'Unknown';

  if (userAgent.includes('Chrome')) {
    name = 'Chrome';
    const match = userAgent.match(/Chrome\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  } else if (userAgent.includes('Firefox')) {
    name = 'Firefox';
    const match = userAgent.match(/Firefox\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
    name = 'Safari';
    const match = userAgent.match(/Version\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  } else if (userAgent.includes('Edge')) {
    name = 'Edge';
    const match = userAgent.match(/Edge\/(\d+)/);
    version = match ? match[1] : 'Unknown';
  }

  return {
    name,
    version,
    isMobile,
    isIOS,
    isAndroid,
  };
};

/**
 * 카메라 권한을 확인합니다.
 */
export const checkCameraPermission = async (): Promise<{
  granted: boolean;
  message: string;
}> => {
  try {
    const result = await navigator.permissions.query({ name: 'camera' as PermissionName });

    if (result.state === 'granted') {
      return { granted: true, message: '카메라 권한이 허용되었습니다.' };
    } else if (result.state === 'prompt') {
      return { granted: false, message: '카메라 권한을 요청해야 합니다.' };
    } else {
      return { granted: false, message: '카메라 권한이 거부되었습니다.' };
    }
  } catch (error) {
    // 권한 API를 지원하지 않는 브라우저의 경우 getUserMedia로 테스트
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      return { granted: true, message: '카메라 권한이 허용되었습니다.' };
    } catch {
      return { granted: false, message: '카메라 권한이 거부되었거나 사용할 수 없습니다.' };
    }
  }
};

/**
 * 디바이스 방향을 감지합니다.
 */
export const getDeviceOrientation = (): 'portrait' | 'landscape' => {
  return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
};

/**
 * 터치 디바이스인지 확인합니다.
 */
export const isTouchDevice = (): boolean => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

/**
 * 디바이스 픽셀 비율을 반환합니다.
 */
export const getDevicePixelRatio = (): number => {
  return window.devicePixelRatio || 1;
};

/**
 * 화면 크기 정보를 반환합니다.
 */
export const getScreenInfo = (): {
  width: number;
  height: number;
  availWidth: number;
  availHeight: number;
  colorDepth: number;
  pixelDepth: number;
} => {
  return {
    width: screen.width,
    height: screen.height,
    availWidth: screen.availWidth,
    availHeight: screen.availHeight,
    colorDepth: screen.colorDepth,
    pixelDepth: screen.pixelDepth,
  };
};

/**
 * 배터리 정보를 반환합니다 (지원되는 경우).
 */
export const getBatteryInfo = async (): Promise<{
  level: number;
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
} | null> => {
  if ('getBattery' in navigator) {
    try {
      const battery = await (navigator as any).getBattery();
      return {
        level: battery.level,
        charging: battery.charging,
        chargingTime: battery.chargingTime,
        dischargingTime: battery.dischargingTime,
      };
    } catch {
      return null;
    }
  }
  return null;
};

/**
 * 네트워크 연결 상태를 확인합니다.
 */
export const getNetworkInfo = (): {
  online: boolean;
  connection?: {
    effectiveType: string;
    downlink: number;
    rtt: number;
  };
} => {
  const online = navigator.onLine;

  let connection;
  if ('connection' in navigator) {
    const conn = (navigator as any).connection;
    connection = {
      effectiveType: conn.effectiveType,
      downlink: conn.downlink,
      rtt: conn.rtt,
    };
  }

  return { online, connection };
};