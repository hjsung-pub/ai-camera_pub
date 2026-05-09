import { useState, type InputHTMLAttributes, type ReactNode } from 'react';

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  type?: string;
  wrapClassName?: string;
  clearButtonLabel?: string;
  onClear?: () => void;
  rightSlot?: ReactNode;
  usePasswordToggle?: boolean;
  passwordShowLabel?: string;
  passwordHideLabel?: string;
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
