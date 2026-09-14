import React, { useState } from 'react';
import { Users, Calendar, MapPin, Clock, Check, Plus, ArrowRight, Eye } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export function ClubCard({ club, onSelectClub }) {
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
      className="directory-card animate-fade-in"
      onClick={() => onSelectClub && onSelectClub(club)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelectClub && onSelectClub(club);
        }
      }}
      aria-label={`View ${club.name} details`}
    >
      {/* Cover Image Banner */}
      <div className="directory-cover">
        <img
          src={club.cover_image || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'}
          alt={club.name}
          className="directory-cover-img"
          loading="lazy"
        />
        <div className="directory-cover-gradient" />
        
        {/* Category Badge */}
        <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 2 }}>
          <span style={{
            fontSize: '10.5px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(7, 9, 14, 0.75)',
            color: 'var(--accent-lime)',
            border: '1px solid rgba(190, 242, 100, 0.3)',
            backdropFilter: 'blur(6px)'
          }}>
            {club.category}
          </span>
        </div>

        {club.is_featured ? (
          <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 2 }}>
            <span style={{
              fontSize: '10px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '3px 8px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--accent)',
              color: '#ffffff',
              boxShadow: '0 2px 8px var(--accent-glow)'
            }}>
              Featured
            </span>
          </div>
        ) : null}
      </div>

      {/* Card Content */}
      <div className="directory-body">
        <div className="directory-header-overlap">
          <img
            src={club.logo || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=150&q=80'}
            alt={club.name}
            className="directory-logo"
            loading="lazy"
          />

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            color: 'var(--text-muted)',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '4px 8px',
            borderRadius: 'var(--radius-sm)'
          }}>
            <Users size={13} color="var(--accent-yellow)" />
            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{memberCount.toLocaleString()}</span>
          </div>
        </div>

        <h4 className="directory-name">{club.name}</h4>

        {club.tagline && (
          <p className="directory-tagline">“{club.tagline}”</p>
        )}

        <p className="directory-desc">
          {club.description}
        </p>

        <div className="directory-meta">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Calendar size={13} color="var(--accent-yellow)" />
              <span>{club.upcoming_events_count || 0} upcoming event{club.upcoming_events_count === 1 ? '' : 's'}</span>
            </span>
            {club.location && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', maxWidth: '130px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <MapPin size={12} color="var(--text-muted)" />
                <span title={club.location}>{club.location.split(',')[0]}</span>
              </span>
            )}
          </div>
        </div>

        {/* Dual Actions: View Club & Join */}
        <div className="directory-actions">
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={(e) => {
              e.stopPropagation();
              onSelectClub && onSelectClub(club);
            }}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          >
            <Eye size={13} />
            <span>View</span>
          </button>

          <button
            type="button"
            onClick={handleToggleJoin}
            disabled={loading}
            className={`btn btn-sm ${isMember ? 'btn-ghost' : 'btn-primary'}`}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              border: isMember ? '1px solid rgba(16, 185, 129, 0.4)' : undefined,
              color: isMember ? '#10b981' : undefined
            }}
          >
            {isMember ? (
              <>
                <Check size={13} color="#10b981" />
                <span>Joined</span>
              </>
            ) : (
              <>
                <Plus size={13} />
                <span>Join</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClubCard;
