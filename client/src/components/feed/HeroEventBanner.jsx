import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, Sparkles, Check } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function HeroEventBanner({ onSelectEvent }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();
  const [events, setEvents] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEvents({ featured: true })
      .then(res => {
        if (res.success && res.data?.length > 0) {
          setEvents(res.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Auto-advance carousel every 6 seconds
  useEffect(() => {
    if (events.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % events.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [events.length]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev === 0 ? events.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev + 1) % events.length);
  };

  const handleRsvp = async (e, ev) => {
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }

    try {
      const res = await api.toggleRsvp(ev.id, 'attending');
      if (res.success) {
        setEvents(prev => prev.map(item => item.id === ev.id ? { ...item, user_rsvp: res.data.user_rsvp, attendees_count: res.data.attendees_count } : item));
        showToast(res.data.user_rsvp ? `RSVP Confirmed for ${ev.title}!` : `RSVP cancelled`, 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to RSVP', 'error');
    }
  };

  if (loading || events.length === 0) return null;

  const currentEvent = events[currentIndex];

  return (
    <div
      className="card animate-fade-in hero-event-banner"
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        marginBottom: '24px',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border-color)'
      }}
    >
      {/* Background Banner Image */}
      <img
        src={currentEvent.image}
        alt={currentEvent.title}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          filter: 'brightness(0.55)',
          transition: 'all 0.5s ease'
        }}
      />

      {/* Dark Gradient Overlay for Maximum Readability */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.25) 0%, rgba(7, 9, 14, 0.78) 60%, rgba(7, 9, 14, 0.96) 100%)',
        zIndex: 1
      }} />

      {/* Content Container */}
      <div className="hero-event-banner__inner" style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end'
      }}>
        {/* Top Badges & Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge" style={{
              backgroundColor: '#C90012',
              color: '#FFFFFF',
              border: '1px solid #C90012',
              padding: '5px 12px',
              fontWeight: '700',
              fontSize: '11px',
              boxShadow: '0 2px 10px rgba(201, 0, 18, 0.3)'
            }}>
              ★ Featured Event
            </span>
            <span className="badge badge-secondary" style={{ backdropFilter: 'blur(8px)', color: '#ffffff' }}>
              {currentEvent.category}
            </span>
          </div>

          {/* Carousel Arrows */}
          {events.length > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={handlePrev}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Title and Details */}
        <div style={{ marginTop: '24px', maxWidth: '820px' }}>
          <h2 className="hero-event-banner__title" style={{
            fontWeight: '800',
            color: '#ffffff',
            marginBottom: '10px',
            lineHeight: '1.15'
          }}>
            {currentEvent.title}
          </h2>

          <p style={{
            fontSize: '15px',
            color: 'rgba(255, 255, 255, 0.86)',
            maxWidth: '680px',
            marginBottom: '18px',
            lineHeight: '1.5',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {currentEvent.description}
          </p>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '22px',
            fontSize: '13.5px',
            color: 'rgba(255, 255, 255, 0.92)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={15} color="var(--accent)" />
              <span>{currentEvent.event_date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={15} color="var(--accent)" />
              <span>{currentEvent.event_time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={15} color="var(--accent)" />
              <span>{currentEvent.location}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => onSelectEvent(currentEvent)}
              className="btn btn-primary btn-sm"
            >
              View Full Details
            </button>
            <button
              onClick={(e) => handleRsvp(e, currentEvent)}
              className={`btn btn-sm ${currentEvent.user_rsvp === 'attending' ? 'btn-secondary' : 'btn-outline'}`}
              style={{
                backgroundColor: currentEvent.user_rsvp === 'attending' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(0, 0, 0, 0.4)',
                borderColor: currentEvent.user_rsvp === 'attending' ? '#10b981' : 'rgba(255, 255, 255, 0.3)',
                color: currentEvent.user_rsvp === 'attending' ? '#34d399' : '#ffffff'
              }}
            >
              {currentEvent.user_rsvp === 'attending' ? (
                <>
                  <Check size={14} />
                  <span>Attending ({currentEvent.attendees_count || 1})</span>
                </>
              ) : (
                <span>RSVP / Attend</span>
              )}
            </button>
          </div>
        </div>

        {/* Carousel indicator dots */}
        {events.length > 1 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '16px'
          }}>
            {events.map((_, idx) => (
              <div
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                style={{
                  width: currentIndex === idx ? '24px' : '7px',
                  height: '7px',
                  borderRadius: '9999px',
                  backgroundColor: currentIndex === idx ? 'var(--accent)' : 'rgba(255, 255, 255, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
