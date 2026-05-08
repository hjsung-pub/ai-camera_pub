import { Link, useLocation } from 'react-router-dom';

type GuidePlaceholderPageProps = {
  title: string;
};

export const GuidePlaceholderPage = ({ title }: GuidePlaceholderPageProps) => {
  const location = useLocation();
  const resolvedTitle = (location.state as { title?: string } | null)?.title?.trim() || title;

  return (
    <div className="guide-content">
      <h1 className="guide-title">{resolvedTitle}</h1>
      <div className="guide-box">
        <p>이 페이지는 샘플 구현을 위한 빈 화면입니다.</p>
      </div>

      <div className="mt-20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
