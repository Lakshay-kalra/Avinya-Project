import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Check, Share2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function EventCard({ event, onSelectEvent }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [rsvpStatus, setRsvpStatus] = useState(event.user_rsvp);
  const [attendeesCount, setAttendeesCount] = useState(event.attendees_count || 0);
  const [loading, setLoading] = useState(false);

  const handleToggleRsvp = async (e) => {
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }

    setLoading(true);
    try {
      const res = await api.toggleRsvp(event.id, 'attending');
      if (res.success) {
        setRsvpStatus(res.data.user_rsvp);
        setAttendeesCount(res.data.attendees_count);
        showToast(res.data.user_rsvp ? `RSVP Confirmed for ${event.title}` : 'RSVP removed', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to update RSVP', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/#event-${event.id}`);
    showToast('Event link copied to clipboard!', 'success');
  };

  return (
    <div
      className="card card-interactive animate-fade-in"
      onClick={() => onSelectEvent && onSelectEvent(event)}
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer'
      }}
    >
      {/* Event Image Banner */}
      <div style={{
        height: '140px',
        background: `url(${event.image}) center/cover no-repeat`,
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(7,9,14,0.85) 100%)'
        }} />

        <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
          <span className="badge badge-accent" style={{ fontSize: '10px' }}>
            {event.category}
          </span>
        </div>

        <button
          onClick={handleShare}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            backgroundColor: 'rgba(0,0,0,0.6)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%',
            color: '#ffffff',
            padding: '6px',
            cursor: 'pointer',
            display: 'flex'
          }}
        >
          <Share2 size={13} />
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h4 style={{ fontSize: '16.5px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px', lineHeight: '1.3' }}>
          {event.title}
        </h4>

        <p style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: '1.45',
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1
        }}>
          {event.description}
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '12px',
          color: 'var(--text-muted)',
          marginBottom: '16px',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={13} color="var(--accent)" />
            <span>{event.event_date} • {event.event_time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={13} color="var(--accent)" />
            <span>{event.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={13} color="var(--accent)" />
            <span>{attendeesCount} campus students attending</span>
          </div>
        </div>

        {/* RSVP Button */}
        <button
          onClick={handleToggleRsvp}
          disabled={loading}
          className={`btn btn-sm ${rsvpStatus === 'attending' ? 'btn-secondary' : 'btn-primary'}`}
          style={{ width: '100%', marginTop: 'auto' }}
        >
          {rsvpStatus === 'attending' ? (
            <>
              <Check size={14} color="#10b981" />
              <span>RSVP Confirmed</span>
            </>
          ) : (
            <span>RSVP / Attend</span>
          )}
        </button>
      </div>
    </div>
  );
}
