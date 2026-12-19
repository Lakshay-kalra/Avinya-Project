import React, { useState, useRef, useEffect } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { 
  Compass, 
  Users, 
  Layers, 
  BookOpen,
  Calendar,
  MapPin,
  Newspaper,
  Bookmark,
  MessageSquare, 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  Monitor, 
  User as UserIcon, 
  LogOut, 
  LogIn, 
  Check, 
  Sparkles,
  Info,
  HelpCircle,
  Shield,
  Menu,
  X,
  Home
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { api } from '../../services/api';
import Avatar from '../common/Avatar';
import AviniqLogo from '../common/AviniqLogo';

export default function Navbar({ activePage, setActivePage, onOpenSearch }) {
  const { user, logout, quickLoginAs, openAuthModal } = useAuth();
  const { theme, setTheme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const themeRef = useRef(null);
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (themeRef.current && !themeRef.current.contains(event.target)) {
        setIsThemeOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch notifications
  useEffect(() => {
    if (user) {
      api.getNotifications()
        .then(res => {
          if (res.success) {
            setNotifications(res.data.notifications || []);
            setUnreadCount(res.data.unread_count || 0);
          }
        })
        .catch(() => {});
    }
  }, [user, activePage]);

  const handleMarkAllRead = async () => {
    try {
      await api.markNotificationsRead();
      setUnreadCount(0);
      setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
    } catch {}
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (onOpenSearch) onOpenSearch(searchQuery.trim());
      setActivePage('search');
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
    { id: 'clubs', label: 'Clubs', icon: Layers },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'saved', label: 'Saved', icon: Bookmark }
  ];

  const demoAccounts = [
    { name: 'Aarav Sharma', email: 'aarav.sharma@univ.edu', branch: 'CS & Eng (3rd Yr)' },
    { name: 'Ananya Deshmukh', email: 'ananya.deshmukh@univ.edu', branch: 'AI & Data Science' },
    { name: 'Rohan Mehta', email: 'rohan.mehta@univ.edu', branch: 'Mechanical Eng' },
    { name: 'Sneha Patel', email: 'sneha.patel@univ.edu', branch: 'Design Media' }
  ];

  return (
    <header className="glass-nav" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: 'var(--navbar-height)',
      zIndex: 800,
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      justifyContent: 'space-between'
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <div
          onClick={() => setActivePage('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <AviniqLogo size="sm" tone="auto" showTagline={true} hideTaglineOnMobile={true} />
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="desktop-search-form" style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-full)',
            padding: '7px 16px',
            width: '240px',
            transition: 'width 0.25s ease, border-color 0.2s ease',
          }}
          className="search-input-wrapper"
          >
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search students, clubs, events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '13px',
                width: '100%'
              }}
            />
          </div>
        </form>
      </div>

      {/* Desktop Main Navigation Links */}
      <MotionConfig reducedMotion="user">
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            position: 'relative',
            padding: '3px',
            borderRadius: 'var(--radius-full)',
          }}
          className="desktop-nav-links"
          aria-label="Primary application navigation"
        >
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '7px 15px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid transparent',
                  background: 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease, transform 0.16s ease',
                  position: 'relative',
                  whiteSpace: 'nowrap',
                }}
                className={`btn-nav${isActive ? ' is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mainNavbarPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'var(--radius-full)',
                      background: '#C90012',
                      boxShadow: '0 2px 10px rgba(201, 0, 18, 0.28)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                  }}
                >
                  <Icon size={17} color="currentColor" />
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </nav>
      </MotionConfig>

      {/* Right Controls: Theme, Notifications, User Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Theme Switcher Dropdown */}
        <div style={{ position: 'relative' }} ref={themeRef}>
          <button
            onClick={() => setIsThemeOpen(!isThemeOpen)}
            className="btn-icon btn-secondary"
            title="Theme Settings"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            {theme === 'dark' ? <Moon size={18} /> : theme === 'light' ? <Sun size={18} /> : <Monitor size={18} />}
          </button>

          {isThemeOpen && (
            <div className="card animate-scale-in" style={{
              position: 'absolute',
              top: '48px',
              right: '0',
              width: '160px',
              padding: '6px',
              zIndex: 900,
              boxShadow: 'var(--shadow-lg)'
            }}>
              {[
                { id: 'dark', label: 'Dark Mode', icon: Moon },
                { id: 'light', label: 'Light Mode', icon: Sun },
                { id: 'system', label: 'System Sync', icon: Monitor }
              ].map((t) => {
                const TIcon = t.icon;
                const isSelected = theme === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => { setTheme(t.id); setIsThemeOpen(false); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'var(--accent-light)' : 'transparent',
                      color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                      border: 'none',
                      fontSize: '13px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <TIcon size={16} />
                      <span>{t.label}</span>
                    </div>
                    {isSelected && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="btn-icon btn-secondary"
            title="Notifications"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                backgroundColor: 'var(--route-orange)',
                color: '#FFFFFF',
                fontSize: '10px',
                fontWeight: '800',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 8px rgba(229, 140, 96, 0.4)'
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="card animate-scale-in" style={{
              position: 'absolute',
              top: '48px',
              right: '-40px',
              width: '340px',
              maxHeight: '440px',
              overflowY: 'auto',
              zIndex: 900,
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Bell size={16} color="var(--accent)" />
                  <span style={{ fontWeight: '700', fontSize: '14px' }}>Notifications</span>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent)',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div style={{ padding: '8px' }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                    No notifications yet
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        setIsNotifOpen(false);
                        if (n.reference_type === 'post') setActivePage('home');
                        if (n.reference_type === 'user') setActivePage('friends');
                        if (n.reference_type === 'event') setActivePage('events');
                      }}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: n.is_read ? 'transparent' : 'var(--accent-light)',
                        borderLeft: n.is_read ? 'none' : '3px solid var(--accent)',
                        marginBottom: '6px',
                        cursor: 'pointer',
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'flex-start',
                        transition: 'background-color 0.15s ease'
                      }}
                      className="notification-item"
                    >
                      <Avatar src={n.actor_avatar} name={n.actor_name || 'System'} size={32} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: '1.4' }}>{n.message}</p>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar & Dropdown */}
        {user ? (
          <div style={{ position: 'relative' }} ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: 'var(--radius-full)'
              }}
            >
              <Avatar src={user.avatar} name={user.name} size={38} isOnline={true} />
            </button>

            {isProfileOpen && (
              <div className="card animate-scale-in" style={{
                position: 'absolute',
                top: '48px',
                right: '0',
                width: '260px',
                padding: '8px',
                zIndex: 900,
                boxShadow: 'var(--shadow-lg)'
              }}>
                {/* User Header */}
                <div style={{
                  padding: '12px',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '6px'
                }}>
                  <p style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)' }}>{user.name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.student_id} â€¢ {user.branch}</p>
                </div>

                <button
                  onClick={() => { setActivePage('profile'); setIsProfileOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    border: 'none',
                    fontSize: '13px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <UserIcon size={16} />
                  <span>View My Profile</span>
                </button>

                {/* Quick Persona Switcher for Testing */}
                <div style={{
                  padding: '8px 12px 4px 12px',
                  fontSize: '11px',
                  fontWeight: '700',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Switch Demo Persona
                </div>

                {demoAccounts.map(demo => (
                  <button
                    key={demo.email}
                    onClick={() => { quickLoginAs(demo.email); setIsProfileOpen(false); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: user.email === demo.email ? 'var(--accent-light)' : 'transparent',
                      color: user.email === demo.email ? 'var(--accent)' : 'var(--text-secondary)',
                      border: 'none',
                      fontSize: '12px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span>{demo.name}</span>
                    {user.email === demo.email && <Check size={13} />}
                  </button>
                ))}

                <div style={{ height: '1px', background: 'var(--border-color)', margin: '8px 0' }} />

                <button
                  onClick={() => { setActivePage('about'); setIsProfileOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    border: 'none',
                    fontSize: '13px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <Info size={15} />
                  <span>About AVINIQ</span>
                </button>

                <button
                  onClick={() => { setActivePage('help'); setIsProfileOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    border: 'none',
                    fontSize: '13px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <HelpCircle size={15} />
                  <span>Help & Support</span>
                </button>

                <button
                  onClick={() => { setActivePage('copyright'); setIsProfileOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    border: 'none',
                    fontSize: '13px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <Shield size={15} />
                  <span>Terms & Guidelines</span>
                </button>

                <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />

                <button
                  onClick={() => { logout(); setIsProfileOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(239, 68, 68, 0.08)',
                    color: '#f87171',
                    border: 'none',
                    fontSize: '13px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <LogOut size={16} />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => openAuthModal('login')}
            className="btn btn-primary btn-sm"
          >
            <LogIn size={15} />
            <span>Sign In</span>
          </button>
        )}

        <button
          type="button"
          className="btn-icon btn-secondary navbar-hamburger-btn"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile navigation drawer">
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setIsMobileMenuOpen(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-full)',
              padding: '8px 14px'
            }}
          >
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search students, clubs, events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '14px',
                width: '100%'
              }}
            />
          </form>

          <nav className="navbar-mobile-drawer__grid" aria-label="Mobile routes">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActivePage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: isActive ? '1px solid #C90012' : '1px solid var(--border-color)',
                    background: isActive ? '#C90012' : 'var(--bg-input)',
                    color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                    fontWeight: isActive ? '700' : '500',
                    fontSize: '13.5px',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={17} color="currentColor" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

