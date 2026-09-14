import React from 'react';

const Link = React.forwardRef(function Link(
  { href, children, className, onClick, onMouseEnter, onMouseLeave, style, ...props },
  ref
) {
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
    if (href && (href.startsWith('#') || href.startsWith('/'))) {
      e.preventDefault();
      const page = href.replace(/^[#/]+/, '') || 'home';
      window.dispatchEvent(new CustomEvent('uconnect:navigate', { detail: page }));
    }
  };

  return (
    <a
      ref={ref}
      href={href || '#'}
      className={className}
      onClick={handleClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: 'pointer', ...style }}
      {...props}
    >
      {children}
    </a>
  );
});

export default Link;
