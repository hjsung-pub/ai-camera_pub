import type { InputHTMLAttributes } from 'react';

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label?: string; // 라디오 버튼 옆에 표시할 라벨 텍스트
  className?: string; // 래퍼 label에 추가할 커스텀 클래스
};

export const Radio = ({ label = '', className, ...props }: RadioProps) => {
  // label이 없으면 no-txt 클래스를 붙여 아이콘 only 스타일을 사용합니다.
  const radioClassName = ['ipt-radio', className, !label && 'no-txt'].filter(Boolean).join(' ');

  return (
    <label className={radioClassName} htmlFor={props.id}>
      <input type="radio" {...props} />
      {/* 아이콘은 SCSS의 span::before background-image로 렌더링됩니다. */}
      <span>{label}</span>
    </label>
  );
};
