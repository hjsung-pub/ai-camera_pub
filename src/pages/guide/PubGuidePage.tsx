import { Link } from 'react-router-dom';

type SampleTask = {
  path: string;
  title: string;
};

const SAMPLE_TASKS: SampleTask[] = [
  { path: '/pub-guide/input-form', title: 'form 컴포넌트' },
  { path: '/pub-guide/custom-popup', title: '레이어 팝업' },
  { path: '/pub-guide/spinner', title: '로딩 스피너 (Spinner)' },
  { path: '/pub-guide/tab', title: '탭 (Tab)' },
  { path: '/pub-guide/accordion', title: '아코디언 (Accordion)' },
  { path: '/pub-guide/pull-to-refresh', title: '아래로 당겨서 새로고침 (Pull to Refresh)' },
  { path: '/pub-guide/infinite-scroll', title: '무한 스크롤 (Infinite Scroll)' },
  { path: '/pub-guide/a-z-navigation', title: 'A-Z 네비게이션' },
];

export const PubGuidePage = () => {
  return (
    <div className="page-container">
      <h1 className="card-title">퍼블 가이드 및 샘플 페이지</h1>

      <div className="mt20">
        {SAMPLE_TASKS.map((task) => (
          <Link
            key={task.path}
            to={task.path}
            state={{ title: task.title }}
            className="btn-txt secondary"
            style={{ display: 'block', marginBottom: '10px', textAlign: 'left' }}
          >
            {task.title}
          </Link>
        ))}
      </div>
    </div>
  );
};
