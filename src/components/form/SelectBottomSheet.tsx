import { useEffect, useMemo, useState } from 'react';
import { CommonBottomSheet } from '@components/popup/CommonBottomSheet';

export type SelectOption = {
  value: string; // 실제 선택/저장에 사용하는 값
  label: string; // 화면에 노출할 옵션 텍스트
};

type SelectBottomSheetProps = {
  options: SelectOption[]; // 바텀시트에 표시할 전체 옵션 목록
  value?: string; // 제어 컴포넌트 모드에서 현재 선택값
  defaultValue?: string; // 비제어 모드 초기 선택값
  placeholder?: string; // 선택 전 버튼에 표시할 기본 텍스트
  title?: string; // 바텀시트 상단 타이틀
  buttonClassName?: string; // 트리거 버튼에 추가할 커스텀 클래스
  disabled?: boolean; // 선택 버튼 비활성화 여부
  onChange?: (value: string) => void; // 옵션 선택 시 호출되는 콜백
};

export const SelectBottomSheet = ({
  options,
  value,
  defaultValue,
  placeholder = '선택',
  title = '항목 선택',
  buttonClassName,
  disabled = false,
  onChange,
}: SelectBottomSheetProps) => {
  // 버튼 클릭으로 열고 닫는 바텀시트 UI 상태를 내부에서 관리한다.
  const [isOpen, setIsOpen] = useState(false);
  // value prop 전달 여부로 제어/비제어 모드를 구분한다.
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = isControlled ? value : internalValue;
  // 현재 선택값에 해당하는 옵션을 찾아 버튼 노출 라벨을 계산한다.
  const selectedOption = useMemo(
    () => options.find((option) => option.value === selectedValue),
    [options, selectedValue],
  );
  const selectedLabel = selectedOption?.label ?? placeholder;
  const hasSelection = Boolean(selectedOption);
  const selectButtonClassName = ['btn-select', hasSelection && 'is-selected', buttonClassName].filter(Boolean).join(' ');

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
    }
  }, [disabled]);

  const handleSelect = (selectedValue: string) => {
    // 비제어 모드에서는 내부 상태를 갱신하고, 콜백이 있으면 부모에도 알린다.
    if (!isControlled) {
      setInternalValue(selectedValue);
    }
    onChange?.(selectedValue);
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={selectButtonClassName}
        onClick={() => setIsOpen(true)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span>{selectedLabel}</span>
      </button>

      <CommonBottomSheet open={isOpen} onClose={() => setIsOpen(false)} title={title}>
        <ul className="select-option-list">
          {options.map((option) => {
            // 현재 선택값과 일치하는 옵션에 active 스타일을 적용한다.
            const isSelected = option.value === selectedValue;

            return (
              <li key={option.value}>
                <button
                  type="button"
                  className={`select-option-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelect(option.value)}
                >
                  <span>{option.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </CommonBottomSheet>
    </>
  );
};
