import React, { useState, useEffect } from 'react';
import { Users, MapPin, Clock, Calendar, Check, Plus, Shield, Award, Share2, MessageSquare, Heart, ExternalLink, Sparkles } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function ClubDetailModal({ clubId, isOpen, onClose, onSelectEvent }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMember, setIsMember] = useState(false);
  const [memberCount, setMemberCount] = useState(0);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    if (clubId && isOpen) {
      setLoading(true);
      setActiveTab('about');
      api.getClubById(clubId)
        .then(res => {
          if (res.success) {
            setClub(res.data);
            setIsMember(res.data.is_member);
            setMemberCount(res.data.member_count);
          }
        })
        .catch((err) => {
          console.error(err);
          showToast('Failed to load club details', 'error');
        })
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

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Club link copied to clipboard!', 'success');
    } else {
      showToast(`Sharing ${club?.name}`, 'info');
    }
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={club?.name || 'Club Details'} maxWidth="760px">
      {loading || !club ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div className="skeleton" style={{ height: '180px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }} />
          <div className="skeleton" style={{ height: '24px', width: '60%', marginBottom: '12px' }} />
          <div className="skeleton" style={{ height: '80px' }} />
        </div>
      ) : (
        <div>
          {/* Banner & Club Identity */}
          <div style={{
            position: 'relative',
            height: '180px',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            marginBottom: '16px',
            background: `url(${club.cover_image || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80'}) center/cover no-repeat`
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(7,9,14,0.15) 0%, rgba(7,9,14,0.88) 100%)'
            }} />
            
            <div style={{ position: 'absolute', top: '14px', right: '14px', display: 'flex', gap: '8px' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(7, 9, 14, 0.8)',
                color: 'var(--accent-lime)',
                border: '1px solid rgba(190, 242, 100, 0.35)',
                backdropFilter: 'blur(8px)'
              }}>
                {club.category}
              </span>
            </div>

            <div style={{
              position: 'absolute',
              bottom: '16px',
              left: '20px',
              right: '20px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '14px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <img
                  src={club.logo || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=200&q=80'}
                  alt={club.name}
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '16px',
                    objectFit: 'cover',
                    border: '3px solid var(--bg-card)',
                    boxShadow: 'var(--shadow-md)',
                    backgroundColor: 'var(--bg-card)'
                  }}
                />
                <div>
                  <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#ffffff', lineHeight: '1.2' }}>
                    {club.name}
                  </h3>
                  {club.tagline && (
                    <p style={{ fontSize: '13px', color: 'var(--accent-yellow)', fontStyle: 'italic' }}>
                      “{club.tagline}”
                    </p>
                  )}
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' }}>
                    <Users size={13} color="var(--accent-yellow)" />
                    <span>{memberCount.toLocaleString()} campus members</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons: Join & Share */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handleShare}
                  className="btn btn-sm btn-ghost"
                  title="Share club"
                  style={{ borderRadius: 'var(--radius-full)', padding: '8px' }}
                >
                  <Share2 size={16} />
                </button>

                <button
                  type="button"
                  onClick={handleToggleJoin}
                  className={`btn btn-sm ${isMember ? 'btn-ghost' : 'btn-primary'}`}
                  style={{
                    borderRadius: 'var(--radius-full)',
                    padding: '8px 18px',
                    border: isMember ? '1px solid rgba(16, 185, 129, 0.4)' : undefined,
                    color: isMember ? '#10b981' : undefined
                  }}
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
          </div>

          {/* Navigation Tabs */}
          <div className="club-modal-tabs" style={{ padding: '0 4px', marginBottom: '20px' }}>
            {[
              { id: 'about', label: 'About' },
              { id: 'events', label: `Events (${(club.upcoming_events?.length || 0) + (club.past_events?.length || 0)})` },
              { id: 'posts', label: `Posts (${club.posts?.length || 0})` },
              { id: 'members', label: `Members (${club.members?.length || 0})` },
              { id: 'leadership', label: `Leadership (${club.leadership?.length || 0})` }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`club-modal-tab ${activeTab === t.id ? 'active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: ABOUT */}
          {activeTab === 'about' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>
                  Overview
                </h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
                  {club.description}
                </p>
              </div>

              {/* Meta Details */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px',
                background: 'var(--bg-input)',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)'
              }}>
                {club.location && (
                  <div>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '0.05em' }}>
                      Primary Meeting Venue
                    </span>
                    <p style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                      <MapPin size={14} color="var(--accent)" />
                      <span>{club.location}</span>
                    </p>
                  </div>
                )}

                {club.meeting_time && (
                  <div>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '0.05em' }}>
                      Regular Sessions
                    </span>
                    <p style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                      <Clock size={14} color="var(--accent-yellow)" />
                      <span>{club.meeting_time}</span>
                    </p>
                  </div>
                )}

                <div>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '0.05em' }}>
                    Category
                  </span>
                  <p style={{ fontSize: '13.5px', fontWeight: '600', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                    <Sparkles size={14} color="var(--accent-lime)" />
                    <span>{club.category}</span>
                  </p>
                </div>
              </div>

              {/* Quick Highlights / Why Join */}
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '10px', color: 'var(--text-primary)' }}>
                  Member Benefits & Activities
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                  {[
                    'Hands-on technical workshops & mentor sessions',
                    'Direct access to campus projects & hackathon teams',
                    'Official certificate of participation & leadership credits',
                    'Exclusive invitations to closed networking dinners'
                  ].map((benefit, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                        background: 'rgba(255, 255, 255, 0.02)',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <Check size={14} color="var(--accent-lime)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EVENTS */}
          {activeTab === 'events' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Upcoming */}
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} color="var(--accent)" />
                  <span>Upcoming Events ({club.upcoming_events?.length || 0})</span>
                </h4>

                {(!club.upcoming_events || club.upcoming_events.length === 0) ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '12px' }}>
                    No upcoming events scheduled right now. Check back soon!
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {club.upcoming_events.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => onSelectEvent && onSelectEvent(ev)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          background: 'var(--bg-input)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-color)',
                          cursor: 'pointer',
                          transition: 'transform 0.2s ease'
                        }}
                      >
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '3px' }}>
                            {ev.title}
                          </p>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {ev.event_date} • {ev.event_time} • {ev.location}
                          </p>
                        </div>
                        <span className="badge badge-accent" style={{ fontSize: '11px' }}>
                          Upcoming
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Past Events */}
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={16} color="var(--accent-yellow)" />
                  <span>Past Events ({club.past_events?.length || 0})</span>
                </h4>

                {(!club.past_events || club.past_events.length === 0) ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '12px' }}>
                    No past events archived yet.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {club.past_events.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => onSelectEvent && onSelectEvent(ev)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '12px 16px',
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-color)',
                          cursor: 'pointer'
                        }}
                      >
                        <div>
                          <p style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '3px' }}>
                            {ev.title}
                          </p>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {ev.event_date} • {ev.location}
                          </p>
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--accent-yellow)', fontWeight: '700' }}>
                          Archived
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: POSTS */}
          {activeTab === 'posts' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(!club.posts || club.posts.length === 0) ? (
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', textAlign: 'center', padding: '32px' }}>
                  No social posts by this society yet.
                </p>
              ) : (
                club.posts.map((post) => (
                  <div
                    key={post.id}
                    style={{
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <Avatar src={post.author_avatar} name={post.author_name} size={36} />
                      <div>
                        <p style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--text-primary)' }}>
                          {post.author_name}
                        </p>
                        <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                          {post.author_branch} • {post.category}
                        </p>
                      </div>
                    </div>

                    <p style={{ fontSize: '13.5px', color: 'var(--text-primary)', lineHeight: '1.5', marginBottom: '10px' }}>
                      {post.content}
                    </p>

                    {post.image_url && (
                      <img
                        src={post.image_url}
                        alt="Post media"
                        style={{
                          width: '100%',
                          maxHeight: '260px',
                          objectFit: 'cover',
                          borderRadius: 'var(--radius-sm)',
                          marginBottom: '10px'
                        }}
                      />
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px', color: 'var(--text-muted)', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Heart size={13} color="var(--accent)" />
                        <span>{post.likes_count} likes</span>
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MessageSquare size={13} />
                        <span>{post.comments_count} comments</span>
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 4: MEMBERS */}
          {activeTab === 'members' && (
            <div className="animate-fade-in">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '12px' }}>
                {(!club.members || club.members.length === 0) ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '20px' }}>
                    No public members listed yet. Be the first to join!
                  </p>
                ) : (
                  club.members.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 14px',
                        background: 'var(--bg-input)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <Avatar src={m.avatar} name={m.name} size={40} />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {m.name}
                        </p>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                          {m.branch || 'Campus Student'}
                        </p>
                        <span className="badge badge-secondary" style={{ fontSize: '9px', padding: '1px 6px', marginTop: '2px', display: 'inline-block' }}>
                          {m.role.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: LEADERSHIP */}
          {activeTab === 'leadership' && (
            <div className="animate-fade-in">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
                {(!club.leadership || club.leadership.length === 0) ? (
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '20px' }}>
                    No designated leads found.
                  </p>
                ) : (
                  club.leadership.map((lead) => (
                    <div
                      key={lead.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 16px',
                        background: 'rgba(229, 9, 20, 0.06)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid rgba(229, 9, 20, 0.25)'
                      }}
                    >
                      <Avatar src={lead.avatar} name={lead.name} size={44} />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {lead.name}
                        </p>
                        <p style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                          {lead.branch} • {lead.year}
                        </p>
                        <span className="badge badge-accent" style={{ fontSize: '9.5px', marginTop: '3px', display: 'inline-block' }}>
                          {lead.role.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

export default ClubDetailModal;
