import { type ReactNode, useId, useState } from 'react';

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabProps = {
  items: TabItem[];
  defaultActiveId?: string;
  className?: string;
};

export const Tab = ({ items, defaultActiveId, className = '' }: TabProps) => {
  // 전달된 기본 탭이 없거나 유효하지 않으면 첫 번째 탭을 활성화한다.
  const initialActiveId = items.some((item) => item.id === defaultActiveId)
    ? defaultActiveId
    : items[0]?.id;
  const [activeId, setActiveId] = useState<string | undefined>(initialActiveId);
  const tabId = useId().replace(/:/g, '');

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={`tab-wrap ${className}`.trim()}>
      <div className="tab-menu" role="tablist" aria-label="탭 메뉴">
        <ul className="tab-list">
          {items.map((item) => {
            const isActive = item.id === activeId;
            const triggerId = `${tabId}-tab-${item.id}`;
            const panelId = `${tabId}-panel-${item.id}`;

            return (
              <li>
                <button
                  key={item.id}
                  id={triggerId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={panelId}
                  className={`item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {items.map((item) => {
        const isActive = item.id === activeId;
        const triggerId = `${tabId}-tab-${item.id}`;
        const panelId = `${tabId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={triggerId}
            className="tab-panel"
            hidden={!isActive}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
};
