import { useAppState } from '../store/AppStateContext';

const PAGE_KEY = 'about';

export const AboutPage = () => {
  const { user, login, logout, pageState, setPageState } = useAppState();

  const handleInputChange = (value: string) => {
    setPageState(PAGE_KEY, 'input', value);
  };

  // 로그인 예시 (실제로는 API 호출)
  const handleLoginExample = () => {
    const mockUser = {
      id: '1',
      email: 'user@example.com',
      name: '홍길동',
      role: 'user' as const,
      preferences: {
        theme: 'light' as const,
        language: 'ko',
      },
    };
    login(mockUser);
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="card-title">소개 페이지</h1>
        <p>이 앱은 AI 카메라 기능을 제공하는 React 애플리케이션입니다.</p>
        <p>일정 관리와 Android 브릿지 통신을 지원합니다.</p>

        <div className="form-group mt-20">
          <label>입력 테스트:</label>
          <input
            type="text"
            value={(pageState[PAGE_KEY]?.input as string) || ''}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="여기에 입력하세요"
          />
        </div>

        <div className="mt-20">
          <p>입력된 값: <strong>{String(pageState[PAGE_KEY]?.input || '없음')}</strong></p>
        </div>

        <div className="card mt-20">
          <h3>사용자 정보 예시</h3>
          {user ? (
            <div>
              <p><strong>이름:</strong> {user.name}</p>
              <p><strong>이메일:</strong> {user.email}</p>
              <p><strong>역할:</strong> {user.role}</p>
              <p><strong>테마:</strong> {user.preferences.theme}</p>
              <button className="btn btn-danger mt-10" onClick={logout}>
                로그아웃
              </button>
            </div>
          ) : (
            <div>
              <p>로그인되어 있지 않습니다.</p>
              <button className="btn btn-primary" onClick={handleLoginExample}>
                로그인 예시
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};