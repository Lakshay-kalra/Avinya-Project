import React from 'react';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';

export default function Sidebar({ setActivePage }) {
  const { user, openAuthModal } = useAuth();

  return (
    <aside className="layout-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Mini Profile Card */}
      {user ? (
        <div className="card" style={{ padding: '16px', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '42px',
            background: '#171717',
            borderBottom: '1px solid #292929',
            zIndex: 0
          }} />
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ marginTop: '10px', marginBottom: '8px' }}>
              <Avatar src={user.avatar} name={user.name} size={54} isOnline={true} />
            </div>
            <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>{user.name}</h4>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{user.branch}</p>
            <span className="badge badge-accent" style={{ fontSize: '10px' }}>{user.student_id}</span>

            <button
              onClick={() => setActivePage('profile')}
              className="btn btn-outline btn-sm"
              style={{ width: '100%', marginTop: '12px' }}
            >
              View Profile
            </button>
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: '18px', textAlign: 'center' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'var(--accent-light)',
            color: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 10px auto'
          }}>
            <Sparkles size={20} />
          </div>
          <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px' }}>Join AVINIQ</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>Connect with your university community & stay updated.</p>
          <button onClick={() => openAuthModal('login')} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
            Sign In / Register
          </button>
        </div>
      )}

      {/* Footer Info Links */}
      <div style={{ padding: '0 8px', fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.8' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '6px' }}>
          <button onClick={() => setActivePage('about')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>About</button>
          <span>â€¢</span>
          <button onClick={() => setActivePage('help')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>Help Center</button>
          <span>â€¢</span>
          <button onClick={() => setActivePage('copyright')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>Privacy & Terms</button>
        </div>
        <p>Â© 2026 AVINIQ Platform Inc. Built for Universities.</p>
      </div>
    </aside>
  );
}

