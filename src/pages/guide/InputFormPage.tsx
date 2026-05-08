import { Link, useLocation } from 'react-router-dom';

const INPUT_COMPONENTS = [
  '라디오 (Radio)',
  '체크박스 (Checkbox)',
  '텍스트 입력 (Text Input)',
  '셀렉트 (Select)',
  '날짜 선택기 (Date Picker)',
  '텍스트 영역 (Textarea)',
  '스위치 (Switch)',
];

export const InputFormPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || 'form 컴포넌트';

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>radio, checkbox, input text, select, DatePicker, Textarea, switch 컴포넌트 퍼블가이드 화면입니다.</p>
      </div>

      <ul className="pull-refresh-list mt20">
        {INPUT_COMPONENTS.map((name) => (
          <li key={name} className="pull-refresh-list__item">
            <strong>{name}</strong>
            <span>샘플 구현 위치</span>
          </li>
        ))}
      </ul>

      <div className="mt20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
