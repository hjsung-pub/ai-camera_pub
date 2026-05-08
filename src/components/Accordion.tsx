import { type ReactNode, useId, useState } from 'react';

export type AccordionBaseItem = {
  id: string;
};

type AccordionProps<T extends AccordionBaseItem> = {
  items: T[];
  renderTitle: (item: T, isOpen: boolean) => ReactNode;
  renderDescription: (item: T, isOpen: boolean) => ReactNode;
  defaultOpenItemId?: string | null;
  className?: string;
};

export const Accordion = <T extends AccordionBaseItem>({
  items,
  renderTitle,
  renderDescription,
  defaultOpenItemId = null,
  className = '',
}: AccordionProps<T>) => {
  // 단일 item만 열리도록 현재 열린 id를 상태로 관리한다.
  const [openItemId, setOpenItemId] = useState<string | null>(defaultOpenItemId);
  // useId 결과의 ":" 문자를 제거해 aria 속성에서 안정적으로 사용한다.
  const accordionId = useId().replace(/:/g, '');

  const handleToggle = (itemId: string) => {
    // 이미 열린 item을 다시 누르면 닫히고, 다른 item을 누르면 교체 오픈된다.
    setOpenItemId((prev) => (prev === itemId ? null : itemId));
  };

  return (
    <ul className={`accordion-list ${className}`.trim()}>
      {items.map((item) => {
        const isOpen = openItemId === item.id;
        // trigger와 content를 aria-controls로 연결하기 위한 고유 id.
        const contentId = `${accordionId}-content-${item.id}`;

        return (
          <li key={item.id} className={`accordion-list__item ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="accordion-list__trigger"
              onClick={() => handleToggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={contentId}
            >
              {renderTitle(item, isOpen)}
              <span className="accordion-list__icon" aria-hidden="true">
                ▾
              </span>
            </button>

            <div id={contentId} className="accordion-list__content" role="region">
              {renderDescription(item, isOpen)}
            </div>
          </li>
        );
      })}
    </ul>
  );
};
