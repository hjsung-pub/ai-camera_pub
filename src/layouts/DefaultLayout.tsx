import type { ReactNode } from 'react';
import { DefaultHeader } from './DefaultHeader';

type DefaultLayoutProps = {
  children: ReactNode;
  wrapperClassName?: string;
  showFooter?: boolean;
};

export const DefaultLayout = ({ children, wrapperClassName, showFooter = true }: DefaultLayoutProps) => {
  const className = ['wrapper', wrapperClassName].filter(Boolean).join(' ');

  return (
    <div className={className}>
      <DefaultHeader />
      <main className="content-wrap">
        <div className="content scroll-area">{children}</div>
      </main>
      {showFooter ? <footer className="footer">AI Camera App</footer> : null}
    </div>
  );
};
