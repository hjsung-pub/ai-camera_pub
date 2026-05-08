import { useEffect, useState } from 'react';
import { registerAndroidMessageHandler, sendToAndroid } from '../bridge/androidBridge';
import { useAppState } from '../store/AppStateContext';
import { checkCameraPermission, getBrowserInfo } from '../utils/device';
import { useApiQuery, useApiMutation } from '../api/common/apiQuery';
import { getUsersApi, updateUserApi } from '../api/endpoints/user';
import type { User } from '../api/types/user';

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


// 홈 페이지: AI 카메라 사진 촬영 + 분석 결과 표시
export const HomePage = () => {
  const { user, setPageState, getPageState } = useAppState();
  const [analysisResults, setAnalysisResults] = useState<AIAnalysisResult[]>([]);
  const [cameraGranted, setCameraGranted] = useState<boolean | null>(null);

  // React Query를 사용한 API 호출 예제: 사용자 목록 조회
  const { data: usersResponse, isLoading: usersLoading, error: usersError } = useApiQuery<User[]>(
    ['users'],
    getUsersApi(),
    {
      enabled: !!user, // 로그인된 경우에만 호출
    }
  );

  // React Query 뮤테이션 예제: 사용자 정보 업데이트
  const updateUserMutation = useApiMutation<User, Partial<User> & { id: string }>(
    updateUserApi(''), // 실제로는 동적 ID 사용
    {
      onSuccess: (data) => {
        if (data.success) {
          alert('사용자 정보가 업데이트되었습니다!');
          // 사용자 목록 쿼리 무효화하여 새로고침
          // queryClient.invalidateQueries(['users']);
        }
      },
      onError: (error) => {
        alert('업데이트에 실패했습니다: ' + error.message);
      },
    }
  );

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

        {/* 탭 선택 */}
        <div className="mb-20">
          <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid #ddd', marginBottom: '20px' }}>
            <button
              className={`btn btn-primary`}
              style={{ borderBottom: '3px solid #007bff' }}
            >
              🤖 AI 분석 ({analysisResults.length})
            </button>

          </div>
        </div>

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

          {/* React Query API 호출 예제: 사용자 목록 */}
          <div className="mt-20">
            <h3>사용자 목록 (API 예제)</h3>
            {usersLoading ? (
              <p>사용자 목록을 불러오는 중...</p>
            ) : usersError ? (
              <p className="text-red-500">사용자 목록을 불러오는데 실패했습니다.</p>
            ) : usersResponse?.success && usersResponse.data ? (
              <div>
                {usersResponse.data.map((userItem) => (
                  <div key={userItem.id} className="card mb-10">
                    <p><strong>이름:</strong> {userItem.name}</p>
                    <p><strong>이메일:</strong> {userItem.email}</p>
                    <p><strong>역할:</strong> {userItem.role}</p>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        // 뮤테이션 호출 예제
                        updateUserMutation.mutate({
                          id: userItem.id,
                          name: userItem.name + ' (업데이트됨)',
                        });
                      }}
                      disabled={updateUserMutation.isPending}
                    >
                      {updateUserMutation.isPending ? '업데이트 중...' : '이름 업데이트'}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p>사용자 목록이 없습니다.</p>
            )}
          </div>
      </div>
    </div>
  );
};
