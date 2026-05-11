import { useEffect, useMemo, useState } from 'react';
import ReactDatePicker from 'react-datepicker';
import CommonPopup from '@components/popup/CommonPopup';
import 'react-datepicker/dist/react-datepicker.css';

const parseDateValue = (value) => {
  if (!value) {
    return null;
  }

  const [year, month, day] = value.split('-').map((part) => Number(part));

  if (!year || !month || !day) {
    return null;
  }

  const parsedDate = new Date(year, month - 1, day);

  if (
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return null;
  }

  return parsedDate;
};

const formatDateValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDateLabel = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
};

export const DatePicker = ({
  value,
  defaultValue,
  placeholder = '날짜를 선택하세요.',
  title = '날짜 선택',
  buttonClassName,
  disabled = false,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const selectedValue = isControlled ? value ?? '' : internalValue;
  const selectedDate = useMemo(() => parseDateValue(selectedValue), [selectedValue]);
  const [draftDate, setDraftDate] = useState(selectedDate);
  const dateButtonClassName = ['btn-date', selectedDate && 'is-selected', buttonClassName].filter(Boolean).join(' ');
  const selectedLabel = selectedDate ? formatDateLabel(selectedDate) : placeholder;

  useEffect(() => {
    if (isOpen) {
      setDraftDate(selectedDate);
    }
  }, [isOpen, selectedDate]);

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
    }
  }, [disabled]);

  const handleConfirm = () => {
    const nextValue = draftDate ? formatDateValue(draftDate) : '';

    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={dateButtonClassName}
        onClick={() => setIsOpen(true)}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span>{selectedLabel}</span>
      </button>

      <CommonPopup
        open={isOpen}
        variant="datepicker"
        title={title}
        confirmText="확인"
        cancelText="취소"
        onClose={() => setIsOpen(false)}
        onConfirm={handleConfirm}
        onCancel={() => setIsOpen(false)}
        content={(
          <div className="datepicker-popup">
            <ReactDatePicker
              selected={draftDate}
              onChange={(date) => setDraftDate(date)}
              inline
              dateFormat="yyyy-MM-dd"
              calendarClassName="datepicker-popup__calendar"
              dayClassName={(date) => {
                const day = date.getDay(); // 0: 일요일, 6: 토요일
                if (day === 0) return 'is-sunday';
                if (day === 6) return 'is-saturday';
                return '';
              }}
            />
          </div>
        )}
      />
    </>
  );
};
