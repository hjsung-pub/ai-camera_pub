import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type PopupVariant = 'alert' | 'confirm' | 'custom';

export type CommonPopupProps = {
  open: boolean;
  variant: PopupVariant;
  popupWidth?: number | string;
  title?: string;
  message?: string;
  content?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  onClose: () => void;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmDisabled?: boolean;
  showCancelButton?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEsc?: boolean;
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
  const popupClassName = `popup-wrap ${variant === 'alert' ? 'type-alert' : ''} ${variant === 'confirm' ? 'type-confirm' : ''}`.trim();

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
