import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Rightbar from './components/layout/Rightbar';
import MobileNav from './components/layout/MobileNav';
import BottomLeftCircularNav from './components/layout/BottomLeftCircularNav';
import AuthModal from './components/auth/AuthModal';
import NewsModal from './components/feed/NewsModal';
import HeroEventBanner from './components/feed/HeroEventBanner';
import UConnectIntro from './components/intro/UConnectIntro';
import AviniqLogo from './components/common/AviniqLogo';

gsap.registerPlugin(useGSAP);

// Lazy-loaded Pages for smooth code splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const FriendsPage = lazy(() => import('./pages/FriendsPage'));
const ClubsPage = lazy(() => import('./pages/ClubsPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const KnowledgePage = lazy(() => import('./pages/KnowledgePage'));
const CampusMapPage = lazy(() => import('./pages/CampusMapPage'));
const CampusNewsPage = lazy(() => import('./pages/CampusNewsPage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));
const SavedPage = lazy(() => import('./pages/SavedPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const MessagesPage = lazy(() => import('./pages/MessagesPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const HelpPage = lazy(() => import('./pages/HelpPage'));
const CopyrightPage = lazy(() => import('./pages/CopyrightPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const VerifyPage = lazy(() => import('./pages/VerifyPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));

function PageLoader() {
  return (
    <div
      style={{
        width: '100%',
        minHeight: '320px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        padding: '24px',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--card)',
        border: '1px solid var(--border)',
      }}
      aria-busy="true"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.85 }}>
        <AviniqLogo size="xs" variant="mark" />
        <div style={{ width: '38%', height: '16px', borderRadius: '6px', background: 'var(--surface)' }} />
      </div>
      <div style={{ width: '72%', height: '14px', borderRadius: '6px', background: 'var(--surface)' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '16px', marginTop: '8px' }}>
        <div style={{ height: '160px', borderRadius: '10px', background: 'var(--surface)' }} />
        <div style={{ height: '160px', borderRadius: '10px', background: 'var(--surface)' }} />
      </div>
    </div>
  );
}

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';

const VALID_APP_PAGES = new Set([
  'home', 'knowledge', 'clubs', 'events', 'map', 'news', 'messages', 'saved',
  'explore', 'friends', 'notifications', 'profile', 'search', 'about', 'help',
  'copyright', 'login', 'signup', 'verify', 'landing'
]);

function getUrlForPage(page) {
  if (['login', 'signup', 'verify'].includes(page)) return `/${page}`;
  if (page === 'home' || page === 'landing') return '/';
  return `/#${page}`;
}

function getInitialPage() {
  if (typeof window === 'undefined') return 'landing';
  const hash = window.location.hash.replace(/^[#/]+/, '');
  if (hash && VALID_APP_PAGES.has(hash)) return hash;
  const path = window.location.pathname.replace(/^\/+/, '');
  if (path && VALID_APP_PAGES.has(path)) return path;
  return 'landing';
}

function AppContent() {
  const { user, loading } = useAuth();
  const [showIntro, setShowIntro] = useState(true);
  const [activePage, setActivePage] = useState(getInitialPage);
  const [selectedUserForProfile, setSelectedUserForProfile] = useState(null);
  const [selectedUserForMessage, setSelectedUserForMessage] = useState(null);
  const [selectedEventForDetail, setSelectedEventForDetail] = useState(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState(null);
  const [activeChannelCategory, setActiveChannelCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const mainContentRef = useRef(null);

  useGSAP(
    () => {
      if (!mainContentRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          mainContentRef.current,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activePage], scope: mainContentRef }
  );

  const navigateToPage = (page) => {
    if (!page) return;
    if (page === 'profile') setSelectedUserForProfile(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetUrl = getUrlForPage(page);
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
  };

  // Handle URL history state & navigation events
  useEffect(() => {
    const handleNavEvent = (e) => {
      if (e.detail) {
        navigateToPage(e.detail);
      }
    };

    const handlePopState = () => {
      setActivePage(getInitialPage());
    };

    window.addEventListener('uconnect:navigate', handleNavEvent);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('uconnect:navigate', handleNavEvent);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Authenticated redirect: If user is logged in, redirect from landing/auth pages to home
  useEffect(() => {
    if (!loading && user && ['landing', 'login', 'signup', 'verify'].includes(activePage)) {
      setActivePage('home');
      window.history.pushState(null, '', '/');
    }
  }, [user, loading, activePage]);

  const navigateToProfile = (userId) => {
    setSelectedUserForProfile(userId);
    setActivePage('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToMessage = (userId) => {
    setSelectedUserForMessage(userId);
    setActivePage('messages');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSearch = (query) => {
    setSearchQuery(query);
    setActivePage('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChannel = (category) => {
    setActiveChannelCategory(category);
    setActivePage('home');
  };

  // Full-Screen Dedicated Authentication & Landing Views
  const renderMainView = () => {
    if (activePage === 'landing') {
      return (
        <Suspense fallback={<PageLoader />}>
          <LandingPage
            onNavigateHome={() => {
              setActivePage('home');
              window.history.pushState(null, '', '/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigatePage={(page) => {
              setActivePage(page);
              window.history.pushState(null, '', page === 'home' ? '/' : `#${page}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateLogin={() => {
              setActivePage('login');
              window.history.pushState(null, '', '/login');
            }}
            onNavigateSignup={() => {
              setActivePage('signup');
              window.history.pushState(null, '', '/signup');
            }}
          />
        </Suspense>
      );
    }

    if (activePage === 'login') {
      return (
        <Suspense fallback={<PageLoader />}>
          <LoginPage
            onNavigateToSignup={() => {
              setActivePage('signup');
              window.history.pushState(null, '', '/signup');
            }}
            onLoginSuccess={() => {
              setActivePage('home');
              window.history.pushState(null, '', '/');
            }}
          />
        </Suspense>
      );
    }

  if (activePage === 'signup') {
    return (
      <Suspense fallback={<PageLoader />}>
        <SignupPage
          onNavigateToLogin={() => {
            setActivePage('login');
            window.history.pushState(null, '', '/login');
          }}
          onSignupSuccess={() => {
            setActivePage('home');
            window.history.pushState(null, '', '/');
          }}
        />
      </Suspense>
    );
  }

  if (activePage === 'verify') {
    return (
      <Suspense fallback={<PageLoader />}>
        <VerifyPage
          onVerified={() => {
            setActivePage('home');
            window.history.pushState(null, '', '/');
          }}
          onBackToLogin={() => {
            setActivePage('login');
            window.history.pushState(null, '', '/login');
          }}
        />
      </Suspense>
    );
  }

  const isWideLayout = ['home', 'explore', 'about', 'help', 'copyright'].includes(activePage);

  return (
    <div className="app-container">
      {/* Top Fixed Sticky Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={navigateToPage}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main Content Area: Full-Width Hero + 2-Column Feed on Home, Standard Layout Elsewhere */}
      {activePage === 'home' ? (
        <main className="home-shell" ref={mainContentRef}>
          <HeroEventBanner
            onSelectEvent={(ev) => {
              setSelectedEventForDetail(ev);
              setActivePage('events');
            }}
          />

          <div className="home-columns">
            <Suspense fallback={<PageLoader />}>
              <HomePage
                onSelectUser={navigateToProfile}
                onSelectEvent={(ev) => {
                  setSelectedEventForDetail(ev);
                  setActivePage('events');
                }}
                activeCategory={activeChannelCategory}
                setActiveCategory={setActiveChannelCategory}
                showHero={false}
              />
            </Suspense>

            <Rightbar
              onSelectNews={(article) => setSelectedNewsArticle(article)}
              onViewAllNews={() => {
                setSearchQuery('News');
                setActivePage('search');
              }}
              setActivePage={setActivePage}
            />
          </div>
        </main>
      ) : (
      <main className="main-layout">
        {/* Left Sticky Sidebar */}
        <Sidebar
          activePage={activePage}
          setActivePage={(page) => {
            if (page === 'profile') setSelectedUserForProfile(null);
            setActivePage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onFilterCategory={handleFilterChannel}
        />

        {/* Center Dynamic Page Content */}
        <div ref={mainContentRef} style={{ minWidth: 0, width: '100%' }}>
        <Suspense fallback={<PageLoader />}>
        {activePage === 'explore' && (
          <ExplorePage
            onSelectUser={navigateToProfile}
            onMessageUser={navigateToMessage}
          />
        )}

        {activePage === 'friends' && (
          <FriendsPage
            onSelectUser={navigateToProfile}
            onMessageUser={navigateToMessage}
          />
        )}

        {activePage === 'clubs' && (
          <ClubsPage />
        )}

        {activePage === 'events' && (
          <EventsPage
            selectedEventFromHero={selectedEventForDetail}
          />
        )}

        {activePage === 'knowledge' && (
          <KnowledgePage
            onSelectUser={navigateToProfile}
            onMessageUser={navigateToMessage}
          />
        )}

        {activePage === 'map' && <CampusMapPage />}

        {activePage === 'news' && (
          <CampusNewsPage onSelectNews={(article) => setSelectedNewsArticle(article)} />
        )}

        {activePage === 'notifications' && <NotificationsPage />}

        {activePage === 'saved' && <SavedPage onNavigate={navigateToPage} />}

        {activePage === 'profile' && (
          <ProfilePage
            profileUserId={selectedUserForProfile}
            onMessageUser={navigateToMessage}
          />
        )}

        {activePage === 'messages' && (
          <MessagesPage
            messageUserId={selectedUserForMessage}
          />
        )}

        {activePage === 'search' && (
          <SearchPage
            initialQuery={searchQuery}
            onSelectUser={navigateToProfile}
            onSelectClub={() => setActivePage('clubs')}
            onSelectEvent={() => setActivePage('events')}
            onSelectNews={(article) => setSelectedNewsArticle(article)}
          />
        )}

        {activePage === 'about' && <AboutPage />}
        {activePage === 'help' && <HelpPage />}
        {activePage === 'copyright' && <CopyrightPage />}
        </Suspense>
        </div>

        {/* Right Sticky Sidebar (College News) */}
        {isWideLayout && (
          <Rightbar
            onSelectNews={(article) => setSelectedNewsArticle(article)}
            onViewAllNews={() => {
              setSearchQuery('News');
              setActivePage('search');
            }}
            setActivePage={setActivePage}
          />
        )}
      </main>
      )}

      {/* Global Auth & News Modals */}
      <AuthModal />

      <NewsModal
        article={selectedNewsArticle}
        isOpen={!!selectedNewsArticle}
        onClose={() => setSelectedNewsArticle(null)}
      />

      {/* Persistent Bottom-Left Circular Navigation */}
      <BottomLeftCircularNav
        onNavigate={navigateToPage}
      />

      {/* Mobile Floating Bottom Bar */}
      <MobileNav
        activePage={activePage}
        setActivePage={navigateToPage}
      />
    </div>
    );
  };

  return (
    <>
      {showIntro && <UConnectIntro onComplete={() => setShowIntro(false)} />}
      {renderMainView()}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
