import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import CommonPopup from '@components/popup/CommonPopup';
import CommonBottomSheet from '@components/popup/CommonBottomSheet';
import { TabMenu3Content } from './TabMenu3Content';

export const PopupPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || '커스텀 팝업';
  const [openAlert, setOpenAlert] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openCustom, setOpenCustom] = useState(false);
  const [openBottomSheet, setOpenBottomSheet] = useState(false);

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
          <button type="button" className="btn-txt primary" onClick={() => setOpenAlert(true)}>
            Alert
          </button>
          <button type="button" className="btn-txt primary" onClick={() => setOpenConfirm(true)}>
            Confirm
          </button>
          <button type="button" className="btn-txt primary" onClick={() => setOpenCustom(true)}>
            Custom
          </button>
          <button type="button" className="btn-txt primary" onClick={() => setOpenBottomSheet(true)}>
            BottomSheet
          </button>
          <button type="button" className="btn-txt primary" onClick={handleToastClick}>Toast</button>
        </div>
      </div>

      <div className="mt20">
        <Link to="/pub-guide" className="btn-txt secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>

      <CommonPopup
        open={openAlert}
        variant="alert"
        message="공통 Alert 팝업 예시입니다."
        confirmText="확인"
        onClose={() => setOpenAlert(false)}
      />

      <CommonPopup
        open={openConfirm}
        variant="confirm"
        title="팝업 타이틀"
        message="진행하시겠습니까?"
        confirmText="확인"
        cancelText="취소"
        onClose={() => setOpenConfirm(false)}
        onConfirm={() => setOpenConfirm(false)}
        onCancel={() => setOpenConfirm(false)}
        confirmDisabled
      />

      <CommonPopup
        open={openCustom}
        variant="custom"
        title="커스텀 팝업"
        confirmText="저장"
        cancelText="닫기"
        onClose={() => setOpenCustom(false)}
        onConfirm={() => setOpenCustom(false)}
        onCancel={() => setOpenCustom(false)}
        content={(
          <div>
            <p>원하는 JSX를 `content`로 전달할 수 있습니다.</p>
            <p className="mt8">폼, 안내 문구, 버튼 등 자유롭게 구성 가능합니다.</p>
          </div>
        )}
        // content={<TabMenu3Content />}
      />

      <CommonBottomSheet
        open={openBottomSheet}
        title="바텀시트 샘플"
        onClose={() => setOpenBottomSheet(false)}
        // footer={(
        //   <div className="btn-wrap">
        //     <button type="button" className="btn-txt secondary" onClick={() => setOpenBottomSheet(false)}>
        //       취소
        //     </button>
        //     <button type="button" className="btn-txt primary" onClick={() => setOpenBottomSheet(false)}>
        //       확인
        //     </button>
        //   </div>
        // )}
      >
        <div>
          <p>CommonBottomSheet 컴포넌트 동작 샘플입니다.</p>
          <p className="mt8">배경 클릭, 상단 핸들 버튼, ESC 키로 닫을 수 있습니다.</p>
        </div>
      </CommonBottomSheet>
    </div>
  );
};
