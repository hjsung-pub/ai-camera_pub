// 앱이 Android WebView 위에서 실행 중인지 확인합니다.
export const isAndroidWebView = () => {
  return typeof window !== 'undefined' && typeof window.AndroidBridge !== 'undefined';
};

// Android 네이티브에 공통 포맷으로 메시지를 전달합니다.
export const sendToAndroid = (event, payload) => {
  const message = { event, payload };

  if (!isAndroidWebView()) {
    console.info('[AndroidBridge] WebView 환경이 아니므로 메시지를 콘솔로 대체합니다.', message);
    return;
  }

  window.AndroidBridge?.postMessage(JSON.stringify(message));
};

// Android 네이티브 -> 웹 메시지를 어디서든 등록할 수 있게 하는 헬퍼입니다.
export const registerAndroidMessageHandler = (handler) => {
  window.onAndroidMessage = (rawMessage) => {
    try {
      const parsed = JSON.parse(rawMessage);
      handler(parsed);
    } catch {
      handler({ event: 'UNKNOWN', payload: rawMessage });
    }
  };
};
