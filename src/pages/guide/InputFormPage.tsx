import { Link, useLocation } from 'react-router-dom';
import { Checkbox } from '@components/form/Checkbox';
import { Radio } from '@components/form/Radio';
import { TextInput } from '@components/form/TextInput';

export const InputFormPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || 'form 컴포넌트';

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>radio, checkbox, input text, select, DatePicker, Textarea, switch 컴포넌트 퍼블가이드 화면입니다.</p>
      </div>

      <ul className="guide-list mt20">
        <li>
          <strong>radio 버튼</strong>
          <div className="ipt-group">
            <Radio id="radio01" name="radio" label="선택 전" />
            <Radio id="radio02" name="radio" label="선택 후" checked readOnly />
            <Radio id="radio03" name="radio" label="선택 전 disabled" disabled />
            <Radio id="radio04" name="radioDis" label="선택 후 disabled" checked disabled readOnly />
          </div>
          
          <strong className="mt20">radio only</strong>
          <div className="ipt-group mt20">
            <Radio id="radio05" name="radioOnly" aria-label="선택 전" />
            <Radio id="radio06" name="radioOnly" aria-label="선택 후" checked readOnly />
          </div>
        </li>

        <li>
          <strong>checkbox</strong>
          <div className="ipt-group">
            <Checkbox id="check01" label="선택 전" />
            <Checkbox id="check02" label="선택 후" checked readOnly />
            <Checkbox id="check03" label="선택 전 disabled" disabled />
            <Checkbox id="check04" label="선택 후 disabled" checked disabled readOnly />
          </div>

          <strong className="mt20">checkbox only</strong>
          <div className="ipt-group mt20">
            <Checkbox id="check05" aria-label="선택 전" />
            <Checkbox id="check06" aria-label="선택 후" checked readOnly />
          </div>
        </li>

        <li>
          <strong>input text</strong>
          <div className="ipt-group type-col">
            <span className="guide-sub-title">입력전</span>
            <TextInput placeholder="텍스트를 입력하세요."/>

            <span className="guide-sub-title">입력후</span>
            <TextInput defaultValue="기본 입력값이 있는 상태" />

            <span className="guide-sub-title">disabled</span>
            <TextInput value="입력값이 있는 상태" disabled />

            <span className="guide-sub-title">readOnly</span>
            <TextInput value="입력값이 있는 상태" readOnly />

            <span className="guide-sub-title">number</span>
            <TextInput type="number" placeholder="숫자를 입력하세요." />

            <span className="guide-sub-title">password</span>
            <TextInput 
              type="password" 
              placeholder="비밀번호를 입력하세요."  
              usePasswordToggle
            />
            
            <span className="guide-sub-title">uint</span>
            <TextInput 
              type="number" 
              className="right"
              rightSlot={<span>cm</span>}
            />
          </div>
        </li>

        <li>
          <strong>select 버튼</strong>
        </li>

        <li>
          <strong>DatePicker</strong>
        </li>

        <li>
          <strong>Textarea</strong>
        </li>

        <li>
          <strong>Switch</strong>
          <div className="switch-box">
            <div className="ipt-switch">
              <input type="checkbox" title="타이틀 작성" id="switch01" />
              <label htmlFor="switch01">스위치 토글버튼</label>
            </div>
            <div className="ipt-switch">
              <input type="checkbox" title="타이틀 작성" disabled id="switch02" />
              <label htmlFor="switch02">disabled</label>
            </div>
          </div>
        </li>
      </ul>

      <div className="mt20">
        <Link to="/pub-guide" className="btn-txt secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
