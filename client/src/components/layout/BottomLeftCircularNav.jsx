import React, { useState } from 'react';
import CircularNavigation from '@/components/ui/cicular-navigation-bar';
import { 
  Home, 
  BookOpen, 
  Layers, 
  Calendar, 
  MapPin, 
  Newspaper, 
  MessageSquare,
  Bookmark,
  Navigation as NavigationIcon,
  Sparkles
} from 'lucide-react';

const defaultNavItems = [
  { name: "Home", icon: Home, href: "#home" },
  { name: "Knowledge", icon: BookOpen, href: "#knowledge" },
  { name: "Clubs", icon: Layers, href: "#clubs" },
  { name: "Events", icon: Calendar, href: "#events" },
  { name: "Map", icon: MapPin, href: "#map" },
  { name: "News", icon: Newspaper, href: "#news" },
  { name: "Messages", icon: MessageSquare, href: "#messages" },
  { name: "Saved", icon: Bookmark, href: "#saved" },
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
            background: '#171717',
            color: '#FFFFFF',
            border: '1px solid #292929',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
            fontWeight: 700,
            fontSize: '14px',
            letterSpacing: '0.02em',
            cursor: 'pointer',
            backdropFilter: 'blur(12px)',
            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
            e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 0, 0, 0.35)';
            e.currentTarget.style.borderColor = '#C90012';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.28)';
            e.currentTarget.style.borderColor = '#292929';
          }}
        >
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'rgba(201, 0, 18, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <NavigationIcon size={14} color="#C90012" />
          </div>
          <span>Navigation</span>
          <Sparkles size={14} color="#C90012" style={{ opacity: 0.95 }} />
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
