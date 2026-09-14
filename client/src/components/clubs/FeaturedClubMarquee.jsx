import React, { useState } from 'react';
import { Users, ArrowRight, Sparkles, Pause, Play } from 'lucide-react';

export function FeaturedClubMarquee({ clubs = [], onSelectClub, loading = false }) {
  const [isPaused, setIsPaused] = useState(false);

  if (loading) {
    return (
      <div className="marquee-section">
        <div className="marquee-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="var(--accent-yellow)" />
            <h3 style={{ fontSize: '20px', fontWeight: '800' }}>Featured Communities</h3>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '24px', overflow: 'hidden', padding: '24px 0' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="skeleton"
              style={{ width: '280px', height: '400px', borderRadius: 'var(--radius-lg)', flexShrink: 0 }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (!clubs || clubs.length === 0) return null;

  // Duplicate clubs list to create a seamless infinite marquee loop
  const marqueeList = [...clubs, ...clubs, ...clubs];

  return (
    <section className="marquee-section" aria-label="Featured Clubs Gallery">
      <div className="marquee-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: 'rgba(250, 204, 21, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(250, 204, 21, 0.3)'
          }}>
            <Sparkles size={18} color="var(--accent-yellow)" />
          </div>
          <div>
            <h3 style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-0.02em', color: '#ffffff' }}>
              Spotlight Communities
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Top campus societies shaping innovation, arts, and leadership
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          className="btn btn-sm btn-ghost"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            color: 'var(--text-muted)',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)',
            padding: '6px 12px'
          }}
          title={isPaused ? 'Resume sliding' : 'Pause sliding'}
          aria-label={isPaused ? 'Resume marquee' : 'Pause marquee'}
        >
          {isPaused ? <Play size={13} color="var(--accent-lime)" /> : <Pause size={13} />}
          <span>{isPaused ? 'Play' : 'Pause'}</span>
        </button>
      </div>

      <div
        className="marquee-viewport"
        style={{ cursor: 'grab' }}
      >
        <div
          className="marquee-track"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {marqueeList.map((club, index) => (
            <div
              key={`${club.id}-${index}`}
              className="featured-club-card"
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
              <img
                src={club.cover_image || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80'}
                alt={club.name}
                className="featured-club-image"
                loading="lazy"
              />

              <div className="featured-club-overlay">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="featured-club-badge">
                    {club.category}
                  </span>
                  {club.logo && (
                    <div className="featured-club-logo-wrap">
                      <img src={club.logo} alt="" className="featured-club-logo" />
                    </div>
                  )}
                </div>

                <h4 className="featured-club-name">{club.name}</h4>

                {club.tagline ? (
                  <p className="featured-club-tagline">“{club.tagline}”</p>
                ) : (
                  <p className="featured-club-tagline">“Build. Create. Innovate.”</p>
                )}

                <p className="featured-club-desc">{club.description}</p>

                <div className="featured-club-footer">
                  <div className="featured-club-members">
                    <Users size={14} color="var(--accent-yellow)" />
                    <span>{(club.member_count || 120).toLocaleString()} members</span>
                  </div>

                  <span className="featured-club-action">
                    <span>View Club</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedClubMarquee;
