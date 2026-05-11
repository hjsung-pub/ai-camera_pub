// 디바이스 및 브라우저 관련 유틸리티 함수들

export const getBrowserInfo = () => {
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

export const checkCameraPermission = async () => {
  try {
    const result = await navigator.permissions.query({ name: 'camera' });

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

export const getDeviceOrientation = () => {
  return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
};

export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export const getDevicePixelRatio = () => {
  return window.devicePixelRatio || 1;
};

export const getScreenInfo = () => {
  return {
    width: screen.width,
    height: screen.height,
    availWidth: screen.availWidth,
    availHeight: screen.availHeight,
    colorDepth: screen.colorDepth,
    pixelDepth: screen.pixelDepth,
  };
};

export const getBatteryInfo = async () => {
  if ('getBattery' in navigator) {
    try {
      const battery = await navigator.getBattery();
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

export const getNetworkInfo = () => {
  const online = navigator.onLine;

  let connection;
  if ('connection' in navigator) {
    const conn = navigator.connection;
    connection = {
      effectiveType: conn.effectiveType,
      downlink: conn.downlink,
      rtt: conn.rtt,
    };
  }

  return { online, connection };
};
