import { Link, useLocation } from 'react-router-dom';

export const SpinnerPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || '로딩 스피너 (Spinner)';

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>로딩 스피너 퍼블가이드 화면입니다.</p>
      </div>

      <div className="mt20">
        <div className="spinner" aria-label="로딩 중" />
      </div>

      <div className="mt20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
