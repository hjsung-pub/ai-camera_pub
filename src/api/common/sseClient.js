import { fetchEventSource } from '@microsoft/fetch-event-source';
import { useEffect, useRef, useState } from 'react';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * SSE 연결 함수 (저수준)
 *
 * fetchEventSource는 네이티브 EventSource와 달리
 * - Authorization 헤더 추가 가능
 * - POST 방식 지원
 * - 연결 끊김 시 자동 재연결
 * - AbortController로 명시적 종료 가능
 *
 * @param {string} url - SSE 엔드포인트 경로
 * @param {object} options
 *   @param {function} options.onMessage  - 메시지 수신 콜백 (data: 파싱된 JSON or 원본 문자열)
 *   @param {function} options.onOpen     - 연결 성공 콜백
 *   @param {function} options.onError    - 에러 콜백
 *   @param {function} options.onClose    - 연결 종료 콜백
 *   @param {object}   options.params     - 쿼리스트링 파라미터
 *   @param {object}   options.body       - POST body (객체 → JSON 자동 변환)
 *   @param {string}   options.method     - HTTP 메서드 (기본: GET)
 *   @param {AbortSignal} options.signal  - AbortController signal
 */
export const connectSSE = (url, options = {}) => {
  const {
    onMessage,
    onOpen,
    onError,
    onClose,
    params,
    body,
    method = 'GET',
    signal,
  } = options;

  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : '';
  const fullUrl = `${BASE_URL}${url}${queryString}`;

  const token = localStorage.getItem('access_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  fetchEventSource(fullUrl, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal,

    async onopen(response) {
      if (response.ok) {
        onOpen?.();
        return;
      }
      // 4xx는 재연결하지 않고 에러 처리
      throw new Error(`SSE 연결 실패: ${response.status}`);
    },

    onmessage(event) {
      // event.event로 이벤트 타입 구분 가능 (서버에서 event: 필드 지정 시)
      try {
        const data = JSON.parse(event.data);
        onMessage?.(data, event.event);
      } catch {
        // JSON이 아닌 경우 원본 문자열 그대로 전달
        onMessage?.(event.data, event.event);
      }
    },

    onerror(error) {
      onError?.(error);
      // 에러 시 재연결을 막으려면 throw 처리
      // throw error;
    },

    onclose() {
      onClose?.();
    },
  });
};

/**
 * SSE 연결 React 훅
 *
 * 사용 예)
 *   // GET 방식 - 쿼리스트링
 *   const { status, lastData } = useSSE('/ai/analysis/stream', {
 *     params: { imageId: '123' },
 *     onMessage: (data) => console.log('수신:', data),
 *   });
 *
 *   // POST 방식 - body 전송
 *   const { status, lastData } = useSSE('/ai/analysis/stream', {
 *     method: 'POST',
 *     body: { imageUrl: 'https://...', model: 'v2' },
 *     onMessage: (data, eventType) => {
 *       if (eventType === 'progress') console.log('진행률:', data.percent);
 *       if (eventType === 'done') console.log('완료:', data.result);
 *     },
 *   });
 *
 *   // 조건부 연결 (버튼 클릭 후 시작)
 *   const [enabled, setEnabled] = useState(false);
 *   const { status } = useSSE('/notifications/stream', { enabled });
 *
 *   // 상태값: 'idle' | 'connecting' | 'connected' | 'error' | 'closed'
 */
export const useSSE = (url, options = {}) => {
  const { params, body, method = 'GET', onMessage, onError, enabled = true } = options;

  const [status, setStatus] = useState('idle');
  const [lastData, setLastData] = useState(null);
  // 메시지 수신 콜백을 ref로 관리해 effect 재실행 없이 최신 함수를 참조합니다.
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  useEffect(() => {
    if (!enabled || !url) {
      return;
    }

    const controller = new AbortController();
    setStatus('connecting');

    connectSSE(url, {
      params,
      body,
      method,
      signal: controller.signal,
      onOpen: () => setStatus('connected'),
      onMessage: (data, eventType) => {
        setLastData(data);
        onMessageRef.current?.(data, eventType);
      },
      onError: (error) => {
        setStatus('error');
        onError?.(error);
      },
      onClose: () => setStatus('closed'),
    });

    // 컴포넌트 언마운트 또는 enabled=false 시 연결 종료
    return () => {
      controller.abort();
      setStatus('closed');
    };
  }, [url, enabled, method]);
  // params/body는 객체이므로 의존성에 넣으면 무한 재연결 발생 → 필요 시 useMemo로 메모이제이션

  return { status, lastData };
};
