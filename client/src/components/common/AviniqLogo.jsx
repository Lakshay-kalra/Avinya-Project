import React, { useId } from 'react';
import './AviniqLogo.css';

export function AviniqMark({ className = '', style }) {
  const uid = useId().replace(/:/g, '');
  const outerGrad = `aviniq-outer-${uid}`;
  const foldGrad = `aviniq-fold-${uid}`;

  return (
    <svg
      className={`aviniq-logo__mark ${className}`.trim()}
      style={style}
      viewBox="0 0 112 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="12" y1="88" x2="96" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF1E1E" />
          <stop offset="48%" stopColor="#F5000D" />
          <stop offset="100%" stopColor="#B8000A" />
        </linearGradient>
        <linearGradient id={foldGrad} x1="22" y1="86" x2="54" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF1212" />
          <stop offset="55%" stopColor="#A80008" />
          <stop offset="100%" stopColor="#5E0004" />
        </linearGradient>
      </defs>
      <path
        d="M6 88 C18 68, 30 34, 42 18 C49 9, 57 10, 64 20 C75 37, 86 67, 102 88 L76 88 C67 74, 59 54, 51 39 C47 31, 41 31, 36 40 C29 53, 22 72, 16 88 Z"
        fill={`url(#${outerGrad})`}
      />
      <path
        d="M16 88 C23 70, 31 48, 39 35 C44 27, 50 28, 54 36 C48 31, 41 33, 35 44 C29 55, 24 72, 21 88 Z"
        fill={`url(#${foldGrad})`}
      />
      <path
        d="M84 6 L87.8 19.2 L101 23 L87.8 26.8 L84 40 L80.2 26.8 L67 23 L80.2 19.2 Z"
        fill="#FF0A0A"
      />
    </svg>
  );
}

export default function AviniqLogo({
  size = 'sm',
  tone = 'auto',
  variant = 'full',
  showTagline = true,
  hideTaglineOnMobile = false,
  className = '',
}) {
  if (variant === 'mark') {
    return (
      <span className={`aviniq-logo aviniq-logo--${size} ${className}`.trim()} aria-label="AVINIQ">
        <AviniqMark />
      </span>
    );
  }

  return (
    <span
      className={[
        'aviniq-logo',
        `aviniq-logo--${size}`,
        `aviniq-logo--${tone}`,
        hideTaglineOnMobile ? 'aviniq-logo--hide-tagline-mobile' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <AviniqMark />
      <span className="aviniq-logo__text">
        <span className="aviniq-logo__wordmark">AVINIQ</span>
        {showTagline && variant === 'full' && (
          <span className="aviniq-logo__tagline">INTELLIGENT ECOSYSTEM</span>
        )}
      </span>
    </span>
  );
}
