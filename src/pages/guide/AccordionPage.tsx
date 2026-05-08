import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

type AccordionItem = {
  id: string;
  title: string;
  description: string;
};

const ACCORDION_ITEMS: AccordionItem[] = [
  {
    id: 'account',
    title: '계정 설정',
    description:
      '프로필 정보, 비밀번호 변경, 로그인 이력 확인 등 계정 관련 설정을 이 영역에서 관리할 수 있습니다.',
  },
  {
    id: 'notifications',
    title: '알림 설정',
    description:
      '푸시 알림, 이메일 알림, 마케팅 수신 여부를 항목별로 조절할 수 있으며 즉시 반영됩니다.',
  },
  {
    id: 'security',
    title: '보안 옵션',
    description:
      '2단계 인증, 기기 등록 상태, 비정상 로그인 감지 설정 등 보안 기능을 구성할 수 있습니다.',
  },
  {
    id: 'billing',
    title: '결제 및 구독',
    description:
      '결제 수단 등록, 구독 플랜 변경, 결제 내역 조회와 영수증 다운로드 기능을 제공합니다.',
  },
  {
    id: 'support',
    title: '고객 지원',
    description:
      '문의 접수, FAQ 확인, 실시간 상담 연결 등 지원 기능을 통해 문제를 빠르게 해결할 수 있습니다.',
  },
];

export const AccordionPage = () => {
  const location = useLocation();
  const pageTitle =
    (location.state as { title?: string } | null)?.title?.trim() || '아코디언 기능 (Accordion)';
  const [openItemId, setOpenItemId] = useState<string | null>(ACCORDION_ITEMS[0]?.id ?? null);

  const handleToggle = (itemId: string) => {
    setOpenItemId((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <div className="guide-content">
      <h1 className="guide-title">{pageTitle}</h1>

      <div className="guide-box">
        <p>목록을 누르면 하단 상세 내용이 펼쳐지고, 다시 누르면 부드러운 애니메이션과 함께 닫힙니다.</p>
      </div>

      <ul className="accordion-list mt-20">
        {ACCORDION_ITEMS.map((item) => {
          const isOpen = openItemId === item.id;
          const contentId = `accordion-content-${item.id}`;

          return (
            <li key={item.id} className={`accordion-list__item ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="accordion-list__trigger"
                onClick={() => handleToggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={contentId}
              >
                <span>{item.title}</span>
                <span className="accordion-list__icon" aria-hidden="true">
                  ▾
                </span>
              </button>

              <div id={contentId} className="accordion-list__content" role="region">
                <p>{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-20">
        <Link to="/pub-guide" className="btn btn-secondary">
          작업 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
