import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Home, BookOpen, Layers, Calendar, Bookmark, MessageSquare, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MobileNav({ activePage, setActivePage }) {
  const { user, openAuthModal } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
    { id: 'clubs', label: 'Clubs', icon: Layers },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'saved', label: 'Saved', icon: Bookmark },
    { id: 'messages', label: 'Chat', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'profile' && !user) {
                  openAuthModal('login');
                } else {
                  setActivePage(item.id);
                }
              }}
              aria-current={isActive ? 'page' : undefined}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                background: 'transparent',
                border: 'none',
                borderRadius: '14px',
                color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                cursor: 'pointer',
                padding: '6px 10px',
                fontSize: '11px',
                fontWeight: isActive ? '700' : '500',
                transition: 'color 0.2s ease'
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileNavPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '14px',
                    background: '#C90012',
                    zIndex: 0
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                <Icon size={19} />
                <span>{item.label}</span>
              </span>
            </button>
          );
        })}
      </nav>
    </MotionConfig>
  );
}
