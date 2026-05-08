import type { ReactNode } from 'react';

type OnlyPageLayoutProps = {
  children: ReactNode;
  wrapperClassName?: string;
};

export const OnlyPageLayout = ({ children, wrapperClassName }: OnlyPageLayoutProps) => {
  const className = ['wrapper', wrapperClassName].filter(Boolean).join(' ');

  return (
    <div className={className}>
      {children}
    </div>
  );
};
