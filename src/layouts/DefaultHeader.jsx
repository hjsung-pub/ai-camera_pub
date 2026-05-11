import { Link } from 'react-router-dom';

export const DefaultHeader = () => {
  return (
    <header className="header">
      <nav>
        <Link to="/">홈</Link>
        <Link to="/about">소개</Link>
        <Link to="/contact">연락처</Link>
        <Link to="/pub-guide">퍼블 가이드</Link>
      </nav>
    </header>
  );
};
