import React, { useState, useEffect } from 'react';
import { Calendar, Search, Filter, Sparkles, MapPin } from 'lucide-react';
import EventCard from '../components/events/EventCard';
import EventDetailModal from '../components/events/EventDetailModal';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function EventsPage({ selectedEventFromHero }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEventModalId, setActiveEventModalId] = useState(selectedEventFromHero?.id || null);

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'Hackathon', label: 'Hackathons' },
    { id: 'Cultural', label: 'Fest & Cultural' },
    { id: 'Workshop', label: 'Workshops' },
    { id: 'Competition', label: 'RoboWars & Tech' },
    { id: 'Sports', label: 'Sports Derby' },
    { id: 'Career', label: 'Career & Alumni' }
  ];

  useEffect(() => {
    if (selectedEventFromHero) {
      setActiveEventModalId(selectedEventFromHero.id);
    }
  }, [selectedEventFromHero]);

  useEffect(() => {
    loadEvents();
  }, [selectedCategory, searchQuery]);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const res = await api.getEvents({
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        search: searchQuery.trim() || undefined
      });
      if (res.success) {
        setEvents(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectEvent = (ev) => {
    setActiveEventModalId(ev.id);
  };

  return (
    <div className="layout-content">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Calendar size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Campus Events & Hackathons</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
          Never miss an upcoming hackathon, guest keynote, concert, coding workshop, or sports championship.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 14px',
            minWidth: '240px',
            flex: 1
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search events by title or venue..."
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

          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {categories.map((c) => {
              const isSelected = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                    backgroundColor: isSelected ? 'var(--accent-light)' : 'var(--bg-card)',
                    color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                    fontWeight: isSelected ? '700' : '500',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <SkeletonLoader type="student" count={6} />
      ) : events.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No events found"
          description="Try selecting another event category or clearing your search keywords."
          actionText="Clear Filters"
          onAction={() => { setSelectedCategory('all'); setSearchQuery(''); }}
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: '20px'
        }}>
          {events.map((ev) => (
            <EventCard
              key={ev.id}
              event={ev}
              onSelectEvent={handleSelectEvent}
            />
          ))}
        </div>
      )}

      {/* Event Detail Modal */}
      <EventDetailModal
        eventId={activeEventModalId}
        isOpen={!!activeEventModalId}
        onClose={() => setActiveEventModalId(null)}
      />
    </div>
  );
}
