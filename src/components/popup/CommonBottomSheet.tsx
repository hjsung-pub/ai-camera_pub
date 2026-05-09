import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type CommonBottomSheetProps = {
  open: boolean; // 바텀시트 열림/닫힘 상태
  onClose: () => void; // 닫기 동작 핸들러
  title?: string; // 상단에 표시할 제목
  children: ReactNode; // 본문 영역 콘텐츠
  footer?: ReactNode; // 하단 고정 액션 영역 콘텐츠
  className?: string; // 바텀시트 박스에 추가할 커스텀 클래스
  closeOnBackdrop?: boolean; // 배경 클릭 시 닫기 허용 여부
  closeOnEsc?: boolean; // ESC 키 입력 시 닫기 허용 여부
};

export const CommonBottomSheet = ({
  open,
  onClose,
  title,
  children,
  footer,
  className = '',
  closeOnBackdrop = true,
  closeOnEsc = true,
}: CommonBottomSheetProps) => {
  // document.body 포털 사용을 위해 클라이언트 마운트 여부를 먼저 확인한다.
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 바텀시트가 열려 있을 때만 ESC 키로 닫기 이벤트를 등록한다.
  useEffect(() => {
    if (!open || !closeOnEsc) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeOnEsc, onClose, open]);

  if (!isMounted) {
    return null;
  }

  const handleBackdropClick = () => {
    if (closeOnBackdrop) {
      onClose();
    }
  };

  // body 포털로 렌더링해 화면 하단 오버레이 레이어를 안정적으로 유지한다.
  return createPortal(
    <div className={`popup-bottom-wrap ${open ? 'is-open' : ''}`.trim()} aria-hidden={!open}>
      <button
        type="button"
        aria-label="바텀시트 닫기"
        className="btn-popup-bg"
        onClick={handleBackdropClick}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title ?? '바텀 시트'}
        aria-hidden={!open}
        className={`popup-bottom-box ${className}`.trim()}
      >
        <button
          type="button"
          aria-label="바텀시트 닫기"
          onClick={onClose}
          className="btn-popup-close"
        >
          <span className="btn-popup-close-bar"></span>
        </button>

        {title ? <h2 className="popup-title">{title}</h2> : null}

        <div className="popup-content">{children}</div>

        {footer ? <div className="popup-footer">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
};

export default CommonBottomSheet;
