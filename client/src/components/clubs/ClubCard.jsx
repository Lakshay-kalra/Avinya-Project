import React, { useState } from 'react';
import { Users, MapPin, Clock, Check, Plus, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function ClubCard({ club, onSelectClub }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [isMember, setIsMember] = useState(club.is_member);
  const [memberCount, setMemberCount] = useState(club.member_count || 0);
  const [loading, setLoading] = useState(false);

  const handleToggleJoin = async (e) => {
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }

    setLoading(true);
    try {
      const res = await api.toggleClubJoin(club.id);
      if (res.success) {
        setIsMember(res.data.is_member);
        setMemberCount(res.data.member_count);
        showToast(res.message, 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to update membership', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card card-interactive animate-fade-in"
      onClick={() => onSelectClub && onSelectClub(club)}
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer'
      }}
    >
      {/* Cover Image */}
      <div style={{
        height: '110px',
        background: `url(${club.cover_image}) center/cover no-repeat`,
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(7,9,14,0.85) 100%)'
        }} />
        <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
          <span className="badge badge-accent" style={{ fontSize: '10px' }}>
            {club.category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '0 20px 20px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Logo overlapping banner */}
        <div style={{ marginTop: '-30px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <img
            src={club.logo}
            alt={club.name}
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              objectFit: 'cover',
              border: '3px solid var(--bg-card)',
              boxShadow: 'var(--shadow-sm)'
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <Users size={14} color="var(--accent)" />
            <span>{memberCount} members</span>
          </div>
        </div>

        <h4 style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
          {club.name}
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
          {club.description}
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
          {club.location && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={13} color="var(--accent)" />
              <span>{club.location}</span>
            </div>
          )}
          {club.meeting_time && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={13} color="var(--accent)" />
              <span>{club.meeting_time}</span>
            </div>
          )}
        </div>

        {/* Join / Member Button */}
        <button
          onClick={handleToggleJoin}
          disabled={loading}
          className={`btn btn-sm ${isMember ? 'btn-secondary' : 'btn-primary'}`}
          style={{ width: '100%', marginTop: 'auto' }}
        >
          {isMember ? (
            <>
              <Check size={14} color="#10b981" />
              <span>Joined Member</span>
            </>
          ) : (
            <>
              <Plus size={14} />
              <span>Join Club</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
