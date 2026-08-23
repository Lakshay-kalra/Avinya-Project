import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Rightbar from './components/layout/Rightbar';
import MobileNav from './components/layout/MobileNav';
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

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';

function AppContent() {
  const [activePage, setActivePage] = useState('home');
  const [selectedUserForProfile, setSelectedUserForProfile] = useState(null);
  const [selectedUserForMessage, setSelectedUserForMessage] = useState(null);
  const [selectedEventForDetail, setSelectedEventForDetail] = useState(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState(null);
  const [activeChannelCategory, setActiveChannelCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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

      {/* Global Modals */}
      <AuthModal />

      {/* Full News Reader Modal */}
      <NewsModal
        article={selectedNewsArticle}
        isOpen={!!selectedNewsArticle}
        onClose={() => setSelectedNewsArticle(null)}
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
