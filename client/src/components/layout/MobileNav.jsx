import React from 'react';
import { Home, Compass, Users, Layers, Video, MessageSquare, User, Bus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MobileNav({ activePage, setActivePage }) {
  const { user, openAuthModal } = useAuth();

  const navItems = [
    { id: 'home', label: 'Feed', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'clubs', label: 'Clubs', icon: Layers },
    { id: 'commute', label: 'Commute', icon: Bus },
    { id: 'reels', label: 'Reels', icon: Video },
    { id: 'messages', label: 'Chat', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="mobile-bottom-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === 'profile' && !user) {
                openAuthModal('login');
              } else {
                setActivePage(item.id);
              }
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              background: 'transparent',
              border: 'none',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px 4px',
              fontSize: '11px',
              fontWeight: isActive ? '700' : '500'
            }}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
