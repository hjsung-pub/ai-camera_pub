import type { InputHTMLAttributes } from 'react';

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string;
  className?: string;
};

export const Checkbox = ({ label = '', className, ...props }: CheckboxProps) => {
  // label이 없으면 no-txt 클래스를 붙여 아이콘 only 스타일을 사용합니다.
  const checkboxClassName = ['ipt-check', className, !label && 'no-txt'].filter(Boolean).join(' ');

  return (
    <label className={checkboxClassName} htmlFor={props.id}>
      <input type="checkbox" {...props} />
      {/* 아이콘은 SCSS의 span::before background-image로 렌더링됩니다. */}
      <span>{label}</span>
    </label>
  );
};
