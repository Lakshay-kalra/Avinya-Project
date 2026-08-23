import React from 'react';
import { 
  Home, 
  Compass, 
  Users, 
  Layers, 
  Calendar, 
  Utensils, 
  Video, 
  MessageSquare, 
  Bookmark, 
  TrendingUp, 
  ShieldCheck, 
  HelpCircle, 
  Info,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';

export default function Sidebar({ activePage, setActivePage, onFilterCategory }) {
  const { user, openAuthModal } = useAuth();

  const mainLinks = [
    { id: 'home', label: 'Feed & Updates', icon: Home },
    { id: 'explore', label: 'Student Directory', icon: Compass },
    { id: 'friends', label: 'My Connections', icon: Users },
    { id: 'clubs', label: 'Campus Clubs', icon: Layers },
    { id: 'events', label: 'Campus Events', icon: Calendar },
    { id: 'food', label: 'Food & Canteens', icon: Utensils },
    { id: 'reels', label: 'Campus Reels', icon: Video },
    { id: 'messages', label: 'Direct Messages', icon: MessageSquare }
  ];

  const categories = ['Hackathons', 'Design', 'AI & Research', 'Achievements', 'Music', 'Career Advice', 'Engineering'];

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
            background: 'linear-gradient(90deg, rgba(229, 9, 20, 0.4) 0%, rgba(20, 26, 39, 0.8) 100%)',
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
          <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px' }}>Join UConnect</h4>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>Connect with your university community & stay updated.</p>
          <button onClick={() => openAuthModal('login')} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
            Sign In / Register
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <div className="card" style={{ padding: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          {mainLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'var(--accent-light)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
                className="btn-ghost"
              >
                <Icon size={18} color={isActive ? 'var(--accent)' : 'currentColor'} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Campus Feed Channels / Quick Tags */}
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <TrendingUp size={16} color="var(--accent)" />
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Campus Channels
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                if (onFilterCategory) onFilterCategory(cat);
                setActivePage('home');
              }}
              style={{
                fontSize: '12px',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-input)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = 'var(--accent)';
                e.target.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'var(--border-color)';
                e.target.style.color = 'var(--text-secondary)';
              }}
            >
              #{cat}
            </button>
          ))}
        </div>
      </div>

      {/* Footer Info Links */}
      <div style={{ padding: '0 8px', fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.8' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '6px' }}>
          <button onClick={() => setActivePage('about')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>About</button>
          <span>•</span>
          <button onClick={() => setActivePage('help')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>Help Center</button>
          <span>•</span>
          <button onClick={() => setActivePage('copyright')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 'inherit' }}>Privacy & Terms</button>
        </div>
        <p>© 2026 UConnect Platform Inc. Built for Universities.</p>
      </div>
    </aside>
  );
}
