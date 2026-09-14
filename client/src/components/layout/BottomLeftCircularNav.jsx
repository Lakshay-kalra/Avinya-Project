import React, { useState } from 'react';
import CircularNavigation from '@/components/ui/cicular-navigation-bar';
import { 
  Home, 
  Compass, 
  Users, 
  Layers, 
  Calendar, 
  Utensils, 
  Video, 
  MessageSquare,
  Navigation as NavigationIcon,
  Sparkles
} from 'lucide-react';

const defaultNavItems = [
  { name: "Feed", icon: Home, href: "#home" },
  { name: "Directory", icon: Compass, href: "#explore" },
  { name: "Connections", icon: Users, href: "#friends" },
  { name: "Clubs", icon: Layers, href: "#clubs" },
  { name: "Events", icon: Calendar, href: "#events" },
  { name: "Food", icon: Utensils, href: "#food" },
  { name: "Reels", icon: Video, href: "#reels" },
  { name: "Messages", icon: MessageSquare, href: "#messages" },
];

export default function BottomLeftCircularNav({ onNavigate, navItems = defaultNavItems }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleCustomNavigate = (item) => {
    toggleMenu();
    if (onNavigate) {
      const pageId = item.href.replace(/^[#/]+/, '') || 'home';
      onNavigate(pageId);
    }
  };

  return (
    <>
      {/* Floating Bottom-Left Button that persists across scrolling */}
      <div 
        className="fixed bottom-6 left-6 z-[8999] flex items-center"
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 8999
        }}
      >
        <button
          id="circular-nav-trigger"
          onClick={toggleMenu}
          aria-label="Navigation"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 20px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #1D3028 0%, #121B17 100%)',
            color: '#EDF0EF',
            border: '1px solid rgba(167, 198, 184, 0.35)',
            boxShadow: '0 8px 24px rgba(15, 19, 16, 0.7), 0 0 16px rgba(167, 198, 184, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.15)',
            fontWeight: 700,
            fontSize: '14px',
            letterSpacing: '0.02em',
            cursor: 'pointer',
            backdropFilter: 'blur(12px)',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(15, 19, 16, 0.9), 0 0 24px rgba(167, 198, 184, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.borderColor = 'rgba(167, 198, 184, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(15, 19, 16, 0.7), 0 0 16px rgba(167, 198, 184, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.borderColor = 'rgba(167, 198, 184, 0.35)';
          }}
        >
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'rgba(167, 198, 184, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <NavigationIcon size={14} color="#A7C6B8" />
          </div>
          <span>Navigation</span>
          <Sparkles size={14} color="#A7C6B8" style={{ opacity: 0.9 }} />
        </button>
      </div>

      {/* Circular Navigation Overlay */}
      <CircularNavigation
        navItems={navItems}
        isOpen={isOpen}
        toggleMenu={toggleMenu}
      />
    </>
  );
}
