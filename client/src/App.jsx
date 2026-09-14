import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Rightbar from './components/layout/Rightbar';
import MobileNav from './components/layout/MobileNav';
import BottomLeftCircularNav from './components/layout/BottomLeftCircularNav';
import AuthModal from './components/auth/AuthModal';
import NewsModal from './components/feed/NewsModal';

// Pages
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import FriendsPage from './pages/FriendsPage';
import ClubsPage from './pages/ClubsPage';
import EventsPage from './pages/EventsPage';
import FoodPage from './pages/FoodPage';
import ReelsPage from './pages/ReelsPage';
import ProfilePage from './pages/ProfilePage';
import MessagesPage from './pages/MessagesPage';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import HelpPage from './pages/HelpPage';
import CopyrightPage from './pages/CopyrightPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import VerifyPage from './pages/VerifyPage';

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/^\/+/, '');
  if (path === 'login') return 'login';
  if (path === 'signup') return 'signup';
  if (path === 'verify') return 'verify';
  const hash = window.location.hash.replace(/^[#/]+/, '');
  if (hash === 'login' || hash === 'signup' || hash === 'verify') return hash;
  return 'home';
}

function AppContent() {
  const { user } = useAuth();
  const [activePage, setActivePage] = useState(getInitialPage);
  const [selectedUserForProfile, setSelectedUserForProfile] = useState(null);
  const [selectedUserForMessage, setSelectedUserForMessage] = useState(null);
  const [selectedEventForDetail, setSelectedEventForDetail] = useState(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState(null);
  const [activeChannelCategory, setActiveChannelCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle URL history state & navigation events
  useEffect(() => {
    const handleNavEvent = (e) => {
      if (e.detail) {
        if (e.detail === 'profile') setSelectedUserForProfile(null);
        setActivePage(e.detail);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (['login', 'signup', 'verify'].includes(e.detail)) {
          window.history.pushState(null, '', `/${e.detail}`);
        } else if (e.detail === 'home') {
          window.history.pushState(null, '', '/');
        } else {
          window.history.pushState(null, '', `#${e.detail}`);
        }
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

  // Authenticated redirect: If user is logged in, redirect away from /login, /signup, /verify
  useEffect(() => {
    if (user && ['login', 'signup', 'verify'].includes(activePage)) {
      setActivePage('home');
      window.history.pushState(null, '', '/');
    }
  }, [user, activePage]);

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

  // Full-Screen Dedicated Authentication Views with 3D Spline Experience
  if (activePage === 'login') {
    return (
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
    );
  }

  if (activePage === 'signup') {
    return (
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
    );
  }

  if (activePage === 'verify') {
    return (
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
    );
  }

  const isWideLayout = ['home', 'explore', 'friends', 'about', 'help', 'copyright'].includes(activePage);

  return (
    <div className="app-container">
      {/* Top Fixed Sticky Navbar */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          if (page === 'profile') setSelectedUserForProfile(null);
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main 3-Column Responsive Grid Layout */}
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
        {activePage === 'home' && (
          <HomePage
            onSelectUser={navigateToProfile}
            onSelectEvent={(ev) => {
              setSelectedEventForDetail(ev);
              setActivePage('events');
            }}
            activeCategory={activeChannelCategory}
            setActiveCategory={setActiveChannelCategory}
          />
        )}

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

        {activePage === 'food' && (
          <FoodPage />
        )}

        {activePage === 'reels' && (
          <ReelsPage
            onSelectUser={navigateToProfile}
          />
        )}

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

        {/* Right Sticky Sidebar (College News & Suggestions) */}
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

      {/* Global Auth & News Modals */}
      <AuthModal />

      <NewsModal
        article={selectedNewsArticle}
        isOpen={!!selectedNewsArticle}
        onClose={() => setSelectedNewsArticle(null)}
      />

      {/* Persistent Bottom-Left Circular Navigation */}
      <BottomLeftCircularNav
        onNavigate={(page) => {
          if (page === 'profile') setSelectedUserForProfile(null);
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Mobile Floating Bottom Bar */}
      <MobileNav
        activePage={activePage}
        setActivePage={(page) => {
          if (page === 'profile') setSelectedUserForProfile(null);
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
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
