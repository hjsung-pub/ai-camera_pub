/**
 * SSE 엔드포인트 예제
 *
 * 서버에서 이벤트를 스트리밍으로 받을 때 사용합니다.
 * 서버 응답 형식 예시:
 *   event: progress
 *   data: {"percent": 50, "message": "분석 중..."}
 *
 *   event: done
 *   data: {"result": {...}, "confidence": 0.95}
 *
 *   event: error
 *   data: {"code": "ANALYSIS_FAILED", "message": "분석 실패"}
 */

import { connectSSE, useSSE } from '../common/sseClient';

// ── AI 분석 스트리밍 ─────────────────────────────────────────────────────

/**
 * [Hook] AI 이미지 분석 결과를 스트리밍으로 수신
 *
 * 사용 예)
 *   const { status, lastData } = useAIAnalysisStream({
 *     imageId: '123',
 *     enabled: isAnalyzing,
 *     onMessage: (data, eventType) => {
 *       if (eventType === 'progress') setProgress(data.percent);
 *       if (eventType === 'done') setResult(data.result);
 *       if (eventType === 'error') setError(data.message);
 *     },
 *   });
 */
export const useAIAnalysisStream = ({ imageId, enabled = true, onMessage, onError }) => {
  return useSSE('/ai/analysis/stream', {
    params: { imageId },
    enabled,
    onMessage,
    onError,
  });
};

/**
 * [Hook] AI 분석을 POST body로 요청하고 결과를 스트리밍으로 수신
 * 분석 옵션이 많거나 imageUrl이 긴 경우 POST 방식 사용
 *
 * 사용 예)
 *   const { status, lastData } = useAIAnalysisStreamPost({
 *     body: { imageUrl: 'https://...', model: 'v2', options: { detectFace: true } },
 *     enabled: isAnalyzing,
 *     onMessage: (data, eventType) => { ... },
 *   });
 */
export const useAIAnalysisStreamPost = ({ body, enabled = true, onMessage, onError }) => {
  return useSSE('/ai/analysis/stream', {
    method: 'POST',
    body,
    enabled,
    onMessage,
    onError,
  });
};

// ── 실시간 알림 스트리밍 ──────────────────────────────────────────────────

/**
 * [Hook] 사용자 알림을 실시간으로 수신
 *
 * 사용 예)
 *   const { status } = useNotificationStream({
 *     userId: '1',
 *     onMessage: (data, eventType) => {
 *       if (eventType === 'notification') addNotification(data);
 *       if (eventType === 'ping') console.log('연결 유지');
 *     },
 *   });
 */
export const useNotificationStream = ({ userId, onMessage, onError }) => {
  return useSSE('/notifications/stream', {
    params: { userId },
    onMessage,
    onError,
  });
};

// ── 직접 연결 방식 (이벤트 핸들러, 버튼 클릭 등) ─────────────────────────

/**
 * [직접 호출] 분석 시작 버튼 클릭 시 SSE 연결
 * AbortController를 직접 관리할 때 사용합니다.
 *
 * 사용 예)
 *   const controllerRef = useRef(null);
 *
 *   const handleStartAnalysis = () => {
 *     controllerRef.current = startAIAnalysis({
 *       imageId: '123',
 *       onProgress: (data) => setProgress(data.percent),
 *       onDone: (data) => setResult(data.result),
 *       onError: (error) => setError(error.message),
 *     });
 *   };
 *
 *   const handleStop = () => {
 *     controllerRef.current?.abort();
 *   };
 */
export const startAIAnalysis = ({ imageId, onProgress, onDone, onError }) => {
  const controller = new AbortController();

  connectSSE('/ai/analysis/stream', {
    params: { imageId },
    signal: controller.signal,
    onMessage: (data, eventType) => {
      if (eventType === 'progress') onProgress?.(data);
      if (eventType === 'done') onDone?.(data);
      if (eventType === 'error') onError?.(data);
    },
    onError,
  });

  // 연결 종료를 위한 controller 반환
  return controller;
};

/**
 * [직접 호출] POST body로 분석 요청 후 스트리밍 수신
 *
 * 사용 예)
 *   const controller = startAIAnalysisPost({
 *     body: { imageUrl: 'https://...', model: 'v2' },
 *     onProgress: (data) => setProgress(data.percent),
 *     onDone: (data) => setResult(data.result),
 *     onError: (error) => setError(error.message),
 *   });
 *
 *   // 중단
 *   controller.abort();
 */
export const startAIAnalysisPost = ({ body, onProgress, onDone, onError }) => {
  const controller = new AbortController();

  connectSSE('/ai/analysis/stream', {
    method: 'POST',
    body,
    signal: controller.signal,
    onMessage: (data, eventType) => {
      if (eventType === 'progress') onProgress?.(data);
      if (eventType === 'done') onDone?.(data);
      if (eventType === 'error') onError?.(data);
    },
    onError,
  });

  return controller;
};
