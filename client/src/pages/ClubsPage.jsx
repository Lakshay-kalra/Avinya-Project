import React, { useState, useEffect, useRef } from 'react';
import { Layers, Search, Sparkles, X, ChevronDown, Filter, Compass } from 'lucide-react';
import FeaturedClubMarquee from '../components/clubs/FeaturedClubMarquee';
import PastEventsGallery from '../components/clubs/PastEventsGallery';
import ClubCard from '../components/clubs/ClubCard';
import ClubDetailModal from '../components/clubs/ClubDetailModal';
import EventDetailModal from '../components/events/EventDetailModal';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function ClubsPage() {
  const [featuredClubs, setFeaturedClubs] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingClubs, setLoadingClubs] = useState(true);
  const [loadingPastEvents, setLoadingPastEvents] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [activeClubModalId, setActiveClubModalId] = useState(null);
  const [activeEventModalId, setActiveEventModalId] = useState(null);

  const exploreSectionRef = useRef(null);

  // All 12 categories as requested
  const categories = [
    { id: 'all', label: 'All Communities' },
    { id: 'Technical', label: 'Technical' },
    { id: 'Cultural', label: 'Cultural' },
    { id: 'Sports', label: 'Sports' },
    { id: 'Entrepreneurship', label: 'Entrepreneurship' },
    { id: 'Music', label: 'Music' },
    { id: 'Arts', label: 'Arts' },
    { id: 'Photography', label: 'Photography' },
    { id: 'Gaming', label: 'Gaming' },
    { id: 'Academic', label: 'Academic' },
    { id: 'Social & Community', label: 'Social & Community' },
    { id: 'Media & Content', label: 'Media & Content' },
    { id: 'Other', label: 'Other' }
  ];

  // Debounce search input for seamless server queries
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 280);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Load featured spotlight clubs once
  useEffect(() => {
    let isMounted = true;
    setLoadingFeatured(true);
    api.getFeaturedClubs()
      .then((res) => {
        if (isMounted && res.success) {
          setFeaturedClubs(res.data || []);
        }
      })
      .catch((err) => console.error('Failed to load featured clubs:', err))
      .finally(() => {
        if (isMounted) setLoadingFeatured(false);
      });

    return () => { isMounted = false; };
  }, []);

  // Load past events once
  useEffect(() => {
    let isMounted = true;
    setLoadingPastEvents(true);
    api.getPastEvents({ limit: 20 })
      .then((res) => {
        if (isMounted && res.success) {
          setPastEvents(res.data || []);
        }
      })
      .catch((err) => console.error('Failed to load past events:', err))
      .finally(() => {
        if (isMounted) setLoadingPastEvents(false);
      });

    return () => { isMounted = false; };
  }, []);

  // Load directory clubs on category or search change
  useEffect(() => {
    let isMounted = true;
    setLoadingClubs(true);

    const params = {};
    if (selectedCategory !== 'all') {
      params.category = selectedCategory;
    }
    if (debouncedSearch.trim()) {
      params.search = debouncedSearch.trim();
    }

    api.getClubs(params)
      .then((res) => {
        if (isMounted && res.success) {
          setClubs(res.data || []);
        }
      })
      .catch((err) => console.error('Failed to load clubs:', err))
      .finally(() => {
        if (isMounted) setLoadingClubs(false);
      });

    return () => { isMounted = false; };
  }, [selectedCategory, debouncedSearch]);

  const handleScrollToExplore = () => {
    if (exploreSectionRef.current) {
      exploreSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setDebouncedSearch('');
  };

  return (
    <div className="layout-content" style={{ maxWidth: '1440px', margin: '0 auto' }}>
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="clubs-hero">
        <div className="clubs-hero-content">
          <div className="clubs-hero-tag">
            <Compass size={14} color="var(--accent-lime)" />
            <span>Campus Communities Hub</span>
          </div>

          <h1 className="clubs-hero-title">
            Discover Your <span>Community</span>
          </h1>

          <p className="clubs-hero-subtitle">
            Find clubs, communities and people who share your interests. Connect with developers, artists, athletes, and builders across campus.
          </p>

          <button
            type="button"
            className="clubs-hero-cta"
            onClick={handleScrollToExplore}
          >
            <span>Explore Clubs</span>
            <ChevronDown size={18} />
          </button>
        </div>

        <div className="clubs-scroll-indicator">
          <span>Scroll to explore</span>
          <ChevronDown size={14} />
        </div>
      </section>

      {/* 2. FEATURED CLUBS — HORIZONTAL SLIDING MARQUEE */}
      <FeaturedClubMarquee
        clubs={featuredClubs}
        loading={loadingFeatured}
        onSelectClub={(club) => setActiveClubModalId(club.id)}
      />

      {/* 3. EXPLORE CLUBS - SEARCH & CATEGORY FILTER BAR */}
      <section ref={exploreSectionRef} className="club-filter-panel" aria-label="Club Directory Filters">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.02em' }}>
              Explore Clubs
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Filter through {categories.length - 1} diverse domains or search by keyword
            </p>
          </div>

          {(selectedCategory !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="btn btn-sm btn-ghost"
              style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--accent)' }}
            >
              <X size={14} />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* Real-time Server Search Bar */}
        <div className="club-search-wrap">
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="club-search-input"
            placeholder="Search clubs by name, description, keywords (e.g. coding, music, football, design)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search clubs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* 12 Pill-style Filter Buttons */}
        <div className="category-pills-wrap" role="tablist" aria-label="Club categories">
          {categories.map((c) => {
            const isSelected = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(c.id)}
                className={`category-pill ${isSelected ? 'active' : ''}`}
              >
                {c.id === 'all' && <Sparkles size={13} />}
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. MAIN CLUB DIRECTORY GRID */}
      <section aria-label="Clubs Directory Grid">
        {loadingClubs ? (
          <div className="club-directory-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="skeleton" style={{ height: '340px', borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : clubs.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No clubs found"
            description="Try a different search query or category to discover active campus societies."
            actionText="Clear Filters"
            onAction={handleClearFilters}
          />
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', padding: '0 4px' }}>
              <span style={{ fontSize: '13.5px', color: 'var(--text-secondary)', fontWeight: '600' }}>
                Showing <strong style={{ color: '#ffffff' }}>{clubs.length}</strong> {selectedCategory !== 'all' ? selectedCategory : ''} community{clubs.length === 1 ? '' : 'ies'}
              </span>
            </div>

            <div className="club-directory-grid">
              {clubs.map((club) => (
                <ClubCard
                  key={club.id}
                  club={club}
                  onSelectClub={(c) => setActiveClubModalId(c.id)}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* 5. EDITORIAL PAST EVENTS MASONRY GALLERY */}
      <PastEventsGallery
        events={pastEvents}
        loading={loadingPastEvents}
        onSelectEvent={(ev) => setActiveEventModalId(ev.id)}
      />

      {/* 6. CLUB DETAIL MODAL */}
      <ClubDetailModal
        clubId={activeClubModalId}
        isOpen={!!activeClubModalId}
        onClose={() => setActiveClubModalId(null)}
        onSelectEvent={(ev) => {
          setActiveClubModalId(null);
          setActiveEventModalId(ev.id);
        }}
      />

      {/* 7. EVENT DETAIL MODAL */}
      <EventDetailModal
        eventId={activeEventModalId}
        isOpen={!!activeEventModalId}
        onClose={() => setActiveEventModalId(null)}
      />
    </div>
  );
}
