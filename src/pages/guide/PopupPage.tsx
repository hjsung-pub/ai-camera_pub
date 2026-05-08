import { Link, useLocation } from 'react-router-dom';
import { toast } from 'sonner';

export const PopupPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || '커스텀 팝업';
  const handleToastClick = () => {
    toast('Toast 버튼이 클릭되었습니다.');
  };

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>기능 연결 전 UI 확인용 버튼 목록입니다.</p>
      </div>

      <div className="mt20">
        <div className="btn-wrap col">
          <button type="button" className="btn btn-primary">Alert</button>
          <button type="button" className="btn btn-primary">Confirm</button>
          <button type="button" className="btn btn-primary" onClick={handleToastClick}>Toast</button>
          <button type="button" className="btn btn-primary">BottomSheet</button>
        </div>
      </div>

      <div className="mt20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
