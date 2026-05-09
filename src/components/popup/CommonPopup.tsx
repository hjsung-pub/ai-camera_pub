import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type PopupVariant = 'alert' | 'confirm' | 'custom' | 'datepicker';

export type CommonPopupProps = {
  open: boolean; // 팝업 열림/닫힘 상태
  variant: PopupVariant; // 팝업 타입 (alert | confirm | custom | datepicker)
  popupWidth?: number | string; // 팝업 최대 너비(px 숫자 또는 CSS 문자열)
  title?: string; // 제목 영역 텍스트
  message?: string; // 기본 본문 메시지 (content 없을 때 사용)
  content?: ReactNode; // 커스텀 본문 콘텐츠
  confirmText?: string; // 확인 버튼 텍스트
  cancelText?: string; // 취소 버튼 텍스트
  onClose: () => void; // 팝업 닫기 핸들러
  onConfirm?: () => void; // 확인 버튼 클릭 핸들러
  onCancel?: () => void; // 취소 버튼 클릭 핸들러
  confirmDisabled?: boolean; // 확인 버튼 비활성화 여부
  showCancelButton?: boolean; // 취소 버튼 표시 여부 (기본: alert 제외 표시)
  closeOnBackdrop?: boolean; // 배경 클릭 시 닫기 허용 여부
  closeOnEsc?: boolean; // ESC 키 입력 시 닫기 허용 여부
};

export const CommonPopup = ({
  open,
  variant,
  popupWidth,
  title,
  message,
  content,
  confirmText,
  cancelText,
  onClose,
  onConfirm,
  onCancel,
  confirmDisabled = false,
  showCancelButton,
  closeOnBackdrop = true,
  closeOnEsc = true,
}: CommonPopupProps) => {
  // SSR/하이드레이션 이슈를 피하기 위해 마운트 이후에만 포털 렌더링한다.
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 팝업이 열려 있을 때만 ESC 키 닫기를 활성화한다.
  useEffect(() => {
    if (!open || !closeOnEsc) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [closeOnEsc, onClose, open]);

  if (!open || !isMounted) {
    return null;
  }

  const primaryLabel = confirmText ?? '확인';
  const secondaryLabel = cancelText ?? '취소';
  const displayContent = content ?? message;
  const shouldShowCancelButton = showCancelButton ?? variant !== 'alert';
  const shouldShowTitle = title !== undefined;
  const popupClassName = `popup-wrap ${variant === 'alert' ? 'type-alert' : ''} ${variant === 'confirm' ? 'type-confirm' : ''} ${variant === 'datepicker' ? 'type-datepicker' : ''}`.trim();

  const handlePrimaryAction = () => {
    // onConfirm이 없으면 기본 동작으로 팝업만 닫는다.
    onConfirm?.();

    if (!onConfirm) {
      onClose();
    }
  };

  const handleSecondaryAction = () => {
    // onCancel이 없으면 기본 동작으로 팝업만 닫는다.
    onCancel?.();

    if (!onCancel) {
      onClose();
    }
  };

  const handleBackdropClick = () => {
    if (closeOnBackdrop) {
      onClose();
    }
  };

  // body 포털에 렌더링해 레이아웃 z-index 영향 없이 오버레이를 보장한다.
  return createPortal(
    <div className={popupClassName} onClick={handleBackdropClick} role="presentation">
      <div
        className="popup-box"
        style={
          popupWidth
            ? { maxWidth: typeof popupWidth === 'number' ? `${popupWidth}px` : popupWidth }
            : undefined
        }
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title ?? '레이어 팝업'}
      >
        <button
          type="button"
          className="btn-popup-close"
          onClick={onClose}
          aria-label="닫기"
        >
          <span className="txt-blind">닫기</span>
        </button>

        {shouldShowTitle ? (
          <div className="popup-title">
            <h3>{title ?? '팝업'}</h3>
          </div>
        ) : null}

        <div className="popup-content">{displayContent}</div>

        <div className="popup-footer">
          <div className="btn-wrap">
            {shouldShowCancelButton ? (
              <button type="button" className="btn-txt secondary" onClick={handleSecondaryAction}>
                {secondaryLabel}
              </button>
            ) : null}
            <button
              type="button"
              className="btn-txt primary"
              onClick={handlePrimaryAction}
              disabled={confirmDisabled}
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CommonPopup;
