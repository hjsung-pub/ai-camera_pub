import { useState, type InputHTMLAttributes, type ReactNode } from 'react';

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  type?: string; // input type 값 (예: text, password, email)
  wrapClassName?: string; // .ipt-wrap에 추가할 커스텀 클래스
  clearButtonLabel?: string; // 초기화 버튼의 스크린리더 라벨
  onClear?: () => void; // 초기화 버튼 클릭 시 실행할 콜백
  rightSlot?: ReactNode; // 입력창 우측 액션 영역에 넣을 커스텀 노드
  usePasswordToggle?: boolean; // password 타입에서 보기/숨기기 버튼 사용 여부
  passwordShowLabel?: string; // 비밀번호 보기 버튼 라벨
  passwordHideLabel?: string; // 비밀번호 숨기기 버튼 라벨
};

export const TextInput = ({
  wrapClassName,
  clearButtonLabel = '입력값 초기화',
  onChange,
  onClear,
  rightSlot,
  usePasswordToggle = false,
  passwordShowLabel = '비밀번호 보기',
  passwordHideLabel = '비밀번호 숨기기',
  type,
  value,
  defaultValue,
  disabled,
  readOnly,
  ...props
}: TextInputProps) => {
  // value prop 유무로 제어/비제어 입력을 구분합니다.
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(String(defaultValue ?? ''));
  const [showPassword, setShowPassword] = useState(false);
  const inputValue = isControlled ? String(value ?? '') : internalValue;
  const showPasswordToggle = type === 'password' && usePasswordToggle;
  const inputType = showPasswordToggle && showPassword ? 'text' : (type || 'text');
  const showClearButton = Boolean(inputValue);
  const inputWrapClassName = ['ipt-wrap', disabled && 'is-disabled', readOnly && 'is-readonly', wrapClassName].filter(Boolean).join(' ');

  const handleChange: InputHTMLAttributes<HTMLInputElement>['onChange'] = (event) => {
    if (!isControlled) {
      setInternalValue(event.target.value);
    }
    onChange?.(event);
  };

  const handleClear = () => {
    // 비활성/읽기 전용 상태에서는 초기화 동작을 막습니다.
    if (disabled || readOnly) {
      return;
    }

    if (!isControlled) {
      setInternalValue('');
    }

    onClear?.();
  };

  return (
    <div className={inputWrapClassName}>
      <input
        type={inputType}
        value={inputValue}
        onChange={handleChange}
        disabled={disabled}
        readOnly={readOnly}
        {...props}
      />
      {(showClearButton || rightSlot) && (
        <div className="ipt-wrap__actions">
          {/* 값이 있을 때만 초기화 버튼을 노출합니다. */}
          {showClearButton && (
            <button type="button" className="btn-clear" onClick={handleClear}>
              <span className="txt-blind">{clearButtonLabel}</span>
            </button>
          )}
          {showPasswordToggle && (
            <button
              type="button"
              className={`btn-pw-view${showPassword ? ' on' : ''}`}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <span className="txt-blind">{showPassword ? passwordHideLabel : passwordShowLabel}</span>
            </button>
          )}
          {rightSlot}
        </div>
      )}
    </div>
  );
};
