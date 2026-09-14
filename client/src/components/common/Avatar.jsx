import React from 'react';

export default function Avatar({ src, name = 'User', size = 42, isOnline = false, className = '' }) {
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'UC';

  const defaultAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || 'User')}&backgroundColor=121b17,1d3028,57492f&textColor=edf0ef`;

  return (
    <div className={`avatar-wrapper ${className}`} style={{ width: size, height: size }}>
      <img
        src={src || defaultAvatar}
        alt={name}
        className="avatar"
        style={{ width: size, height: size }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = defaultAvatar;
        }}
      />
      {isOnline && <span className="avatar-online-dot" />}
    </div>
  );
}
