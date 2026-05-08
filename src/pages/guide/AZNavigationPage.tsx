import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

type DirectoryItem = {
  name: string;
  description: string;
};

const ALPHABETS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const DIRECTORY_ITEMS: DirectoryItem[] = [
  { name: 'Apple Store', description: '프리미엄 리셀러 및 서비스 센터 안내' },
  { name: 'Blue Bottle', description: '스페셜티 커피 매장 정보' },
  { name: 'Coupang Hub', description: '로켓배송 물류 거점 위치' },
  { name: 'Dyson Center', description: '제품 체험 및 AS 접수 가능 지점' },
  { name: 'E-Mart Traders', description: '창고형 대형마트 매장 목록' },
  { name: 'Google Campus', description: '개발자 행사 및 커뮤니티 공간' },
  { name: 'Hyundai Outlet', description: '브랜드 아울렛 입점 매장 정보' },
  { name: 'IKEA', description: '가구 쇼룸 및 픽업 포인트 위치' },
  { name: 'JYP Center', description: '공연 및 팬 이벤트 공간 안내' },
  { name: 'Kakao Place', description: '오피스 및 제휴 공간 정보' },
  { name: 'Line Friends', description: '캐릭터 스토어 지점 안내' },
  { name: 'Muji', description: '생활용품 매장 운영 시간 정보' },
  { name: 'Naver Square', description: '테크 밋업 및 전시 행사 장소' },
  { name: 'Olive Young', description: '헬스&뷰티 스토어 지점 목록' },
  { name: 'Paris Baguette', description: '베이커리 매장 위치 및 운영시간' },
  { name: 'Samsung Store', description: '갤럭시 제품 체험 및 수리 접수' },
  { name: 'Tesla Center', description: '시승 신청 및 서비스 센터 정보' },
  { name: 'Uniqlo', description: '패션 매장 재고 확인 가능 지점' },
  { name: 'Zara', description: '시즌 컬렉션 입고 매장 정보' },
];

export const AZNavigationPage = () => {
  const location = useLocation();
  const pageTitle = (location.state as { title?: string } | null)?.title?.trim() || 'A-Z 네비게이션';
  const [activeLetter, setActiveLetter] = useState<string>('A');

  const groupedItems = useMemo(() => {
    const map = new Map<string, DirectoryItem[]>();

    // A-Z 모든 키를 먼저 만들어 두어 인덱스 버튼을 고정된 순서로 렌더링한다.
    ALPHABETS.forEach((letter) => {
      map.set(letter, []);
    });

    // 각 항목의 첫 글자를 기준으로 섹션에 배치한다.
    DIRECTORY_ITEMS.forEach((item) => {
      const firstLetter = item.name.charAt(0).toUpperCase();
      if (map.has(firstLetter)) {
        map.get(firstLetter)?.push(item);
      }
    });

    return map;
  }, []);

  const availableLetters = useMemo(
    // 실제 데이터가 있는 알파벳만 섹션으로 보여준다.
    () => ALPHABETS.filter((letter) => (groupedItems.get(letter)?.length ?? 0) > 0),
    [groupedItems],
  );

  useEffect(() => {
    // 초기 진입 시 첫 번째 유효 알파벳을 활성 상태로 지정한다.
    if (availableLetters.length > 0) {
      setActiveLetter(availableLetters[0]);
    }
  }, [availableLetters]);

  const moveToLetter = (letter: string) => {
    // 선택한 알파벳 섹션으로 부드럽게 스크롤 이동한다.
    const section = document.getElementById(`letter-${letter}`);
    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveLetter(letter);
  };

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>A-Z 인덱스를 누르면 해당 알파벳 섹션으로 즉시 이동하고, 데이터가 없는 글자는 비활성화되는 네비게이션 예시입니다.</p>
      </div>

      <div className="az-nav-layout mt20">
        <div className="az-nav-sections">
          {availableLetters.map((letter) => {
            const items = groupedItems.get(letter) ?? [];
            return (
              <section id={`letter-${letter}`} key={letter} className="az-section">
                <h2 className="az-section__title">{letter}</h2>
                <ul className="az-section__list">
                  {items.map((item) => (
                    <li key={item.name} className="az-section__item">
                      <strong>{item.name}</strong>
                      <span>{item.description}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <nav className="az-index-nav" aria-label="A-Z 네비게이션">
          {ALPHABETS.map((letter) => {
            // 항목이 없는 알파벳은 클릭을 막고 비활성 스타일로 표시한다.
            const isDisabled = (groupedItems.get(letter)?.length ?? 0) === 0;
            const isActive = !isDisabled && letter === activeLetter;

            return (
              <button
                key={letter}
                type="button"
                className={`az-index-nav__button${isActive ? ' is-active' : ''}`}
                disabled={isDisabled}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => moveToLetter(letter)}
              >
                {letter}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
