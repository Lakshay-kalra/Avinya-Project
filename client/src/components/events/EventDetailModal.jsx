import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, Check, Share2, Award, UserCheck } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function EventDetailModal({ eventId, isOpen, onClose }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvpStatus, setRsvpStatus] = useState(null);
  const [attendeesCount, setAttendeesCount] = useState(0);

  useEffect(() => {
    if (eventId && isOpen) {
      setLoading(true);
      api.getEventById(eventId)
        .then(res => {
          if (res.success) {
            setEvent(res.data);
            setRsvpStatus(res.data.user_rsvp);
            setAttendeesCount(res.data.attendees_count);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [eventId, isOpen]);

  const handleToggleRsvp = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    try {
      const res = await api.toggleRsvp(event.id, 'attending');
      if (res.success) {
        setRsvpStatus(res.data.user_rsvp);
        setAttendeesCount(res.data.attendees_count);
        showToast(res.data.user_rsvp ? `RSVP Confirmed for ${event.title}` : 'RSVP removed', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to update RSVP', 'error');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Event link copied to clipboard!', 'success');
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={event?.title || 'Event Details'} maxWidth="720px">
      {loading || !event ? (
        <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading event details...</div>
      ) : (
        <div>
          {/* Banner */}
          <div style={{
            position: 'relative',
            height: '200px',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            marginBottom: '20px',
            background: `url(${event.image}) center/cover no-repeat`
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(7,9,14,0.92) 100%)'
            }} />
            <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
              <span className="badge badge-accent">{event.category}</span>
            </div>
            <button
              onClick={handleShare}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                backgroundColor: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '50%',
                color: '#ffffff',
                padding: '6px',
                cursor: 'pointer',
                display: 'flex'
              }}
            >
              <Share2 size={15} />
            </button>
            <div style={{ position: 'absolute', bottom: '16px', left: '20px', right: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#ffffff', lineHeight: '1.25' }}>{event.title}</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Organized by {event.organizer_name || 'Campus Council'}</p>
            </div>
          </div>

          {/* Time, Venue & Action */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            paddingBottom: '18px',
            borderBottom: '1px solid var(--border-color)',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={16} color="var(--accent)" />
                <span><strong>Date:</strong> {event.event_date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} color="var(--accent)" />
                <span><strong>Time:</strong> {event.event_time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="var(--accent)" />
                <span><strong>Venue:</strong> {event.location}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                onClick={handleToggleRsvp}
                className={`btn btn-lg ${rsvpStatus === 'attending' ? 'btn-secondary' : 'btn-primary'}`}
              >
                {rsvpStatus === 'attending' ? (
                  <>
                    <Check size={16} color="#10b981" />
                    <span>RSVP Confirmed ({attendeesCount})</span>
                  </>
                ) : (
                  <span>Confirm Attendance</span>
                )}
              </button>
              <button
                onClick={async () => {
                  if (!user) return openAuthModal('login');
                  const res = await api.toggleEventReminder(event.id);
                  if (res.success) showToast(res.data.reminder_set ? 'Event reminder added to Notifications!' : 'Reminder removed', 'success');
                }}
                className="btn btn-outline btn-lg"
              >
                Remind Me
              </button>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>Event Overview</h4>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
              {event.description}
            </p>
          </div>

          {/* Attendees List */}
          {event.attendees && event.attendees.length > 0 && (
            <div>
              <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UserCheck size={16} color="var(--accent)" />
                <span>Registered Students ({event.attendees.length})</span>
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {event.attendees.map((att) => (
                  <div
                    key={att.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 10px',
                      background: 'var(--bg-input)',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <Avatar src={att.avatar} name={att.name} size={24} />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-primary)' }}>{att.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
