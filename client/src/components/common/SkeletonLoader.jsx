import React from 'react';

export default function SkeletonLoader({ type = 'post', count = 2 }) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (type === 'post') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {items.map((key) => (
          <div key={key} className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div className="skeleton" style={{ width: '46px', height: '46px', borderRadius: '50%' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <div className="skeleton" style={{ width: '40%', height: '14px' }} />
                <div className="skeleton" style={{ width: '25%', height: '10px' }} />
              </div>
            </div>
            <div className="skeleton" style={{ width: '100%', height: '14px', marginBottom: '8px' }} />
            <div className="skeleton" style={{ width: '85%', height: '14px', marginBottom: '16px' }} />
            <div className="skeleton" style={{ width: '100%', height: '220px', borderRadius: 'var(--radius-sm)' }} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'student') {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {items.map((key) => (
          <div key={key} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="skeleton" style={{ width: '72px', height: '72px', borderRadius: '50%', marginBottom: '16px' }} />
            <div className="skeleton" style={{ width: '60%', height: '16px', marginBottom: '8px' }} />
            <div className="skeleton" style={{ width: '40%', height: '12px', marginBottom: '16px' }} />
            <div className="skeleton" style={{ width: '100%', height: '36px', borderRadius: 'var(--radius-sm)' }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {items.map((key) => (
        <div key={key} className="skeleton" style={{ width: '100%', height: '70px', borderRadius: 'var(--radius-sm)' }} />
      ))}
    </div>
  );
}
