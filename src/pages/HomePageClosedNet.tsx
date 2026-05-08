import { useEffect, useState } from 'react';
import { registerAndroidMessageHandler, sendToAndroid } from '../bridge/androidBridge';
import { useAppState } from '../store/AppStateContext';
import { checkCameraPermission, getBrowserInfo } from '../utils/device';

const PAGE_KEY = 'home';

// AI 분석 결과 타입
interface AIAnalysisResult {
  id: string;
  imageUrl: string;
  analysis: {
    objects: string[];
    confidence: number;
    description: string;
  };
  timestamp: string;
}

// 홈 페이지: AI 카메라 사진 촬영 + 분석 결과 표시 (폐쇄망 최적화)
export const HomePage = () => {
  const { user, setPageState, getPageState } = useAppState();
  const [analysisResults, setAnalysisResults] = useState<AIAnalysisResult[]>([]);
  const [cameraGranted, setCameraGranted] = useState<boolean | null>(null);

  useEffect(() => {
    // 카메라 권한 확인
    const checkPermission = async () => {
      const result = await checkCameraPermission();
      setCameraGranted(result.granted);
    };
    void checkPermission();

    // 네이티브에서 전달한 사진 분석 결과를 수신
    registerAndroidMessageHandler((message) => {
      if (message.event === 'PHOTO_ANALYZED') {
        const payload = message.payload as { imageUrl: string; analysis: AIAnalysisResult['analysis'] };
        const result: AIAnalysisResult = {
          id: String(Date.now()),
          imageUrl: payload.imageUrl,
          analysis: payload.analysis,
          timestamp: new Date().toISOString(),
        };
        setAnalysisResults(prev => [result, ...prev]);
        setPageState(PAGE_KEY, 'lastAnalysis', result.timestamp);
      }
    });
  }, [setPageState]);

  const handleOpenCamera = () => {
    sendToAndroid('OPEN_CAMERA', {
      source: 'HomePage',
      requestedAt: new Date().toISOString(),
    });
  };



  const browserInfo = getBrowserInfo();

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="card-title">AI 카메라 분석</h1>

        {/* 폐쇄망 환경 상태 표시 */}
        <div className="alert alert-info mb-20" style={{ backgroundColor: '#e7f3ff', borderLeft: '4px solid #2196F3' }}>
          <strong>🔒 폐쇄망 환경</strong>
          <p style={{ marginTop: '5px', fontSize: '14px' }}>
            API: {import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'}<br/>
          </p>
        </div>

        {user ? (
          <div className="mb-20">
            <p>환영합니다, <strong>{user.name}</strong>님!</p>
            <p>이메일: {user.email}</p>
          </div>
        ) : (
          <div className="alert alert-warning mb-20">
            로그인이 필요합니다.
          </div>
        )}

        <div className="mb-20">
          <h3>카메라 상태</h3>
          <p>브라우저: {browserInfo.name} {browserInfo.version}</p>
          <p>카메라 권한: {cameraGranted === null ? '확인 중...' : cameraGranted ? '허용됨' : '거부됨'}</p>
        </div>

        <div className="button-group mb-20">
          <button
            className="btn btn-primary"
            onClick={handleOpenCamera}
            disabled={!cameraGranted}
          >
            📷 카메라 촬영
          </button>
        </div>

        <div className="mb-20">
          <p>마지막 분석: {String(getPageState(PAGE_KEY).lastAnalysis ?? '없음')}</p>
        </div>

        {/* AI 분석 결과 */}
        <div>
          <h3>AI 분석 결과</h3>
          {analysisResults.length === 0 ? (
            <p>아직 분석된 사진이 없습니다.</p>
          ) : (
            <div>
              {analysisResults.map((result) => (
                <div key={result.id} className="card mb-10">
                  <img
                    src={result.imageUrl}
                    alt="분석된 이미지"
                    style={{ maxWidth: '200px', maxHeight: '150px', marginBottom: '10px' }}
                  />
                  <p><strong>감지된 객체:</strong> {result.analysis.objects.join(', ')}</p>
                  <p><strong>신뢰도:</strong> {Math.round(result.analysis.confidence * 100)}%</p>
                  <p><strong>설명:</strong> {result.analysis.description}</p>
                  <p><small>분석 시간: {new Date(result.timestamp).toLocaleString()}</small></p>
                </div>
              ))}
            </div>
          )}
        </div>


      </div>
    </div>
  );
};
