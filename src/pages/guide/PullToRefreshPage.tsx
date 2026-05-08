import { useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const PULL_THRESHOLD = 50;
const MAX_PULL_DISTANCE = 100;

const createItems = () => {
  const refreshedAt = new Date().toLocaleTimeString('ko-KR');

  return Array.from({ length: 12 }, (_, index) => ({
    id: `${Date.now()}-${index}`,
    label: `${index + 1}번째 샘플 항목`,
    refreshedAt,
  }));
};

export const PullToRefreshPage = () => {
  const location = useLocation();
  const pageTitle =
    (location.state as { title?: string } | null)?.title?.trim() ||
    '아래로 당겨서 새로고침 (Pull to Refresh)';

  // 스크롤 위치/터치 시작점/현재 당김 거리를 ref로 들고 있어
  // 터치 이벤트 사이에서도 최신 값을 안전하게 참조한다.
  const containerRef = useRef<HTMLDivElement | null>(null);
  const startYRef = useRef<number | null>(null);
  const pullDistanceRef = useRef(0);

  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [items, setItems] = useState(createItems);
  const [lastRefreshedAt, setLastRefreshedAt] = useState(new Date());

  pullDistanceRef.current = pullDistance;

  const statusText = useMemo(() => {
    if (isRefreshing) {
      return '새 데이터를 불러오는 중...';
    }

    if (pullDistance >= PULL_THRESHOLD) {
      return '손을 놓으면 새로고침됩니다';
    }

    return '아래로 당겨서 새로고침';
  }, [isRefreshing, pullDistance]);

  const refreshData = async () => {
    // 실제 서비스에서는 이 구간에 API 재조회 로직을 연결하면 된다.
    setIsRefreshing(true);
    setPullDistance(PULL_THRESHOLD);

    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });

    setItems(createItems());
    setLastRefreshedAt(new Date());
    setIsRefreshing(false);
    setPullDistance(0);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isRefreshing || !containerRef.current) {
      return;
    }

    // 리스트가 맨 위(0)일 때만 pull-to-refresh를 시작한다.
    if (containerRef.current.scrollTop !== 0) {
      startYRef.current = null;
      return;
    }

    startYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (isRefreshing || startYRef.current === null || !containerRef.current) {
      return;
    }

    const currentY = event.touches[0]?.clientY ?? startYRef.current;
    const deltaY = currentY - startYRef.current;

    // 손가락을 아래로 내릴 때(+deltaY)만 당김 동작으로 인정한다.
    if (deltaY <= 0 || containerRef.current.scrollTop > 0) {
      setIsPulling(false);
      setPullDistance(0);
      return;
    }

    // 일부 브라우저의 passive touchmove 경고를 피하기 위해 preventDefault는 호출하지 않는다.
    setIsPulling(true);
    // 당김 거리를 약간 감쇠시켜 자연스러운 저항감을 만든다.
    setPullDistance(Math.min(MAX_PULL_DISTANCE, deltaY * 0.45));
  };

  const handleTouchEnd = () => {
    startYRef.current = null;

    if (!isPulling) {
      setPullDistance(0);
      return;
    }

    setIsPulling(false);

    // 임계치 이상 당긴 뒤 손을 놓았을 때만 새로고침을 실행한다.
    if (pullDistanceRef.current >= PULL_THRESHOLD && !isRefreshing) {
      void refreshData();
      return;
    }

    setPullDistance(0);
  };

  return (
    <div className="guide-content">
      <div
        ref={containerRef}
        className="pull-refresh-page"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div className="pull-refresh-indicator" style={{ height: `${pullDistance}px` }}>
          <div className={`pull-refresh-indicator__text ${isRefreshing ? 'is-refreshing' : ''}`}>
            {statusText}
          </div>
        </div>

        <div
          className="pull-refresh-content"
          style={{
            transform: `translateY(${pullDistance}px)`,
            transition: isPulling ? 'none' : 'transform 0.2s ease',
          }}
        >
          <h1 className="guide-title">{pageTitle}</h1>

          <div className="guide-box">
            <p>
              리스트를 맨 위까지 올린 뒤 아래로 당기면 새 데이터 로딩이 시작됩니다. 
              <br />
              임계치 이상 당긴 다음 손을 놓으면 새로고침이 실행되는 퍼블가이드 화면입니다.
            </p>
          </div>

          <p className="pull-refresh-meta">
            마지막 갱신 시간: {lastRefreshedAt.toLocaleTimeString('ko-KR')}
          </p>

          <ul className="pull-refresh-list mt20">
            {items.map((item) => (
              <li key={item.id} className="pull-refresh-list__item">
                <strong>{item.label}</strong>
                <span>{item.refreshedAt} 기준 데이터</span>
              </li>
            ))}
          </ul>

          <div className="mt20">
            <Link to="/pub-guide" className="btn btn-secondary">
              작업 목록으로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
