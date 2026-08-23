import React, { useState, useEffect } from 'react';
import { Search, Users, Layers, Calendar, Newspaper, MessageCircle } from 'lucide-react';
import StudentCard from '../components/explore/StudentCard';
import ClubCard from '../components/clubs/ClubCard';
import EventCard from '../components/events/EventCard';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function SearchPage({ initialQuery = '', onSelectUser, onSelectClub, onSelectEvent, onSelectNews }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState({ students: [], clubs: [], events: [], posts: [], news: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (searchTerm) => {
    if (!searchTerm || !searchTerm.trim()) return;
    setLoading(true);
    try {
      const res = await api.searchAll(searchTerm.trim());
      if (res.success) {
        setResults(res.data);
      }
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    performSearch(query);
  };

  const totalResults =
    (results.students?.length || 0) +
    (results.clubs?.length || 0) +
    (results.events?.length || 0) +
    (results.news?.length || 0);

  return (
    <div className="layout-content">
      {/* Search Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '8px' }}>Global Campus Search</h1>
        <form onSubmit={handleSearchSubmit}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 18px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Search size={20} color="var(--accent)" />
            <input
              type="text"
              placeholder="Search across students, clubs, events, posts, and college news..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '15px',
                width: '100%'
              }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Search
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <SkeletonLoader type="student" count={3} />
      ) : query && totalResults === 0 ? (
        <EmptyState
          icon={Search}
          title={`No results found for "${query}"`}
          description="Try searching with different keywords, branch names, or club titles."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Students Section */}
          {results.students?.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Users size={18} color="var(--accent)" />
                <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Students ({results.students.length})</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                {results.students.map((st) => (
                  <StudentCard key={st.id} student={st} onSelectUser={onSelectUser} />
                ))}
              </div>
            </div>
          )}

          {/* Clubs Section */}
          {results.clubs?.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Layers size={18} color="var(--accent)" />
                <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Clubs & Societies ({results.clubs.length})</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {results.clubs.map((c) => (
                  <ClubCard key={c.id} club={c} onSelectClub={onSelectClub} />
                ))}
              </div>
            </div>
          )}

          {/* Events Section */}
          {results.events?.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Calendar size={18} color="var(--accent)" />
                <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Campus Events ({results.events.length})</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {results.events.map((ev) => (
                  <EventCard key={ev.id} event={ev} onSelectEvent={onSelectEvent} />
                ))}
              </div>
            </div>
          )}

          {/* College News Section */}
          {results.news?.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Newspaper size={18} color="var(--accent)" />
                <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Campus News ({results.news.length})</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {results.news.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelectNews && onSelectNews(item)}
                    className="card card-interactive"
                    style={{ padding: '16px', cursor: 'pointer' }}
                  >
                    <span className="badge badge-accent" style={{ marginBottom: '8px' }}>{item.category}</span>
                    <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '6px' }}>{item.title}</h4>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
