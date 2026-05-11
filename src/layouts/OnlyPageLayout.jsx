export const OnlyPageLayout = ({ children, wrapperClassName }) => {
  const className = ['wrapper', wrapperClassName].filter(Boolean).join(' ');

  return (
    <div className={className}>
      {children}
    </div>
  );
};
