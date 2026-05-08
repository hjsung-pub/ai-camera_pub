import { Link, useLocation } from 'react-router-dom';
import { Tab, type TabItem } from '../../components/Tab';
import { TabMenu3Content } from './TabMenu3Content';

const TAB_ITEMS: TabItem[] = [
  {
    id: 'menu1',
    label: '메뉴1',
    content: (
      <div>
        <strong>메뉴1 상세내용</strong>
        <p>메뉴1을 선택했을 때 표시되는 상세 안내 영역입니다.</p>
      </div>
    ),
  },
  {
    id: 'menu2',
    label: '메뉴2',
    content: (
      <div>
        <strong>메뉴2 상세내용</strong>
        <p>메뉴2를 선택했을 때 다른 내용으로 교체되어 표시됩니다.</p>
      </div>
    ),
  },
  {
    id: 'menu3',
    label: '메뉴3',
    // 마지막 탭은 별도 TSX 컴포넌트를 content로 전달하는 예시.
    content: <TabMenu3Content />,
  },
];

export const TabPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || '탭 (Tab)';

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>메뉴1, 메뉴2, 메뉴3 중 선택한 탭에 따라 하단 상세내용이 바뀌는 탭 컴포넌트 예시입니다.</p>
      </div>

      <Tab items={TAB_ITEMS} className="mt20" />

      <div className="mt20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
