import React, { useState, useEffect } from 'react';
import { Users, MapPin, Clock, Calendar, Check, Plus, Shield, Award } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function ClubDetailModal({ clubId, isOpen, onClose }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMember, setIsMember] = useState(false);
  const [memberCount, setMemberCount] = useState(0);

  useEffect(() => {
    if (clubId && isOpen) {
      setLoading(true);
      api.getClubById(clubId)
        .then(res => {
          if (res.success) {
            setClub(res.data);
            setIsMember(res.data.is_member);
            setMemberCount(res.data.member_count);
          }
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [clubId, isOpen]);

  const handleToggleJoin = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    try {
      const res = await api.toggleClubJoin(club.id);
      if (res.success) {
        setIsMember(res.data.is_member);
        setMemberCount(res.data.member_count);
        showToast(res.message, 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to update membership', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={club?.name || 'Club Details'} maxWidth="720px">
      {loading || !club ? (
        <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading club details...</div>
      ) : (
        <div>
          {/* Banner & Logo */}
          <div style={{
            position: 'relative',
            height: '160px',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            marginBottom: '20px',
            background: `url(${club.cover_image}) center/cover no-repeat`
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(7,9,14,0.9) 100%)'
            }} />
            <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
              <span className="badge badge-accent">{club.category}</span>
            </div>
            <div style={{ position: 'absolute', bottom: '16px', left: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src={club.logo}
                alt={club.name}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  objectFit: 'cover',
                  border: '3px solid var(--bg-card)',
                  boxShadow: 'var(--shadow-md)'
                }}
              />
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>{club.name}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{memberCount} active campus members</p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              {club.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} color="var(--accent)" />
                  <span>{club.location}</span>
                </div>
              )}
              {club.meeting_time && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={15} color="var(--accent)" />
                  <span>{club.meeting_time}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleToggleJoin}
              className={`btn btn-sm ${isMember ? 'btn-secondary' : 'btn-primary'}`}
            >
              {isMember ? (
                <>
                  <Check size={14} color="#10b981" />
                  <span>Joined</span>
                </>
              ) : (
                <>
                  <Plus size={14} />
                  <span>Join Club</span>
                </>
              )}
            </button>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>About the Club</h4>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {club.description}
            </p>
          </div>

          {/* Leadership & Core Team */}
          {club.members && club.members.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Shield size={16} color="var(--accent)" />
                <span>Leadership & Core Members</span>
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
                {club.members.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 12px',
                      background: 'var(--bg-input)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <Avatar src={m.avatar} name={m.name} size={36} />
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {m.name}
                      </p>
                      <span className="badge badge-accent" style={{ fontSize: '9px', padding: '1px 6px' }}>
                        {m.role.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Club Events */}
          {club.events && club.events.length > 0 && (
            <div>
              <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={16} color="var(--accent)" />
                <span>Upcoming Club Events</span>
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {club.events.map((ev) => (
                  <div
                    key={ev.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      background: 'var(--bg-input)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div>
                      <p style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--text-primary)' }}>{ev.title}</p>
                      <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{ev.event_date} • {ev.location}</p>
                    </div>
                    <span className="badge badge-secondary">{ev.category}</span>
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
