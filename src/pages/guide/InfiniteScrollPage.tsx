import { useCallback, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

const INITIAL_VISIBLE_COUNT = 20;
const LOAD_MORE_COUNT = 10;
const TOTAL_ITEM_COUNT = 100;
const BOTTOM_THRESHOLD = 12;

const createItems = () =>
  Array.from({ length: TOTAL_ITEM_COUNT }, (_, index) => ({
    id: index + 1,
    label: `샘플 리스트 ${index + 1}`,
  }));

export const InfiniteScrollPage = () => {
  const location = useLocation();
  const pageTitle =
    (location.state as { title?: string } | null)?.title?.trim() || '무한 스크롤 (Infinite Scroll)';
  const allItems = useMemo(createItems, []);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const visibleItems = allItems.slice(0, visibleCount);
  const hasMore = visibleCount < allItems.length;

  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) {
      return;
    }

    setIsLoadingMore(true);

    // 실제 API 호출이 들어갈 구간을 단순 지연으로 대체한다.
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, allItems.length));
      setIsLoadingMore(false);
    }, 350);
  }, [allItems.length, hasMore, isLoadingMore]);

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    const isAtBottom = scrollHeight - scrollTop - clientHeight <= BOTTOM_THRESHOLD;

    if (isAtBottom) {
      loadMore();
    }
  };

  return (
    <div className="guide-content" onScroll={handleScroll}>
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>
          최초에 20개 항목을 보여주고, 스크롤이 맨 아래에 도달하면 다음 항목 10개를 자동으로 불러오는 무한 스크롤 퍼블가이드 화면입니다.
        </p>
      </div>

      <ul className="pull-refresh-list mt20">
        {visibleItems.map((item) => (
          <li key={item.id} className="pull-refresh-list__item">
            <strong>{item.label}</strong>
          </li>
        ))}
      </ul>

      <p className="pull-refresh-meta">
        현재 표시: {visibleItems.length}개 / 전체 {allItems.length}개
      </p>

      {isLoadingMore && (
        <p className="pull-refresh-meta" aria-live="polite">
          다음 리스트를 불러오는 중...
        </p>
      )}

      {!hasMore && (
        <p className="pull-refresh-meta" aria-live="polite">
          모든 리스트를 불러왔습니다.
        </p>
      )}
    </div>
  );
};
