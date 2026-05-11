import { DefaultHeader } from './DefaultHeader';

export const DefaultLayout = ({ children, wrapperClassName, showFooter = true }) => {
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
