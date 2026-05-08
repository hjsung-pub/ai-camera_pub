// Android WebView 환경에서 주입되는 브릿지 타입을 선언합니다.
declare global {
  interface Window {
    AndroidBridge?: {
      postMessage: (message: string) => void;
    };
    onAndroidMessage?: (message: string) => void;
  }
}

export interface AndroidMessage<T = unknown> {
  event: string;
  payload: T;
}

// 앱이 Android WebView 위에서 실행 중인지 확인합니다.
export const isAndroidWebView = (): boolean => {
  return typeof window !== 'undefined' && typeof window.AndroidBridge !== 'undefined';
};

// Android 네이티브에 공통 포맷으로 메시지를 전달합니다.
export const sendToAndroid = (event: string, payload: unknown): void => {
  const message: AndroidMessage = { event, payload };

  if (!isAndroidWebView()) {
    console.info('[AndroidBridge] WebView 환경이 아니므로 메시지를 콘솔로 대체합니다.', message);
    return;
  }

  window.AndroidBridge?.postMessage(JSON.stringify(message));
};

// Android 네이티브 -> 웹 메시지를 어디서든 등록할 수 있게 하는 헬퍼입니다.
export const registerAndroidMessageHandler = (handler: (message: AndroidMessage) => void): void => {
  window.onAndroidMessage = (rawMessage: string) => {
    try {
      const parsed = JSON.parse(rawMessage) as AndroidMessage;
      handler(parsed);
    } catch {
      handler({ event: 'UNKNOWN', payload: rawMessage });
    }
  };
};
