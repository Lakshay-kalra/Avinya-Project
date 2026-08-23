import React, { useState, useEffect } from 'react';
import { Newspaper, UserPlus, Flame, ChevronRight, Check, Clock } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../common/Avatar';

export default function Rightbar({ onSelectNews, onViewAllNews, setActivePage }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [news, setNews] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [connectingIds, setConnectingIds] = useState(new Set());
  const [connectedIds, setConnectedIds] = useState(new Set());

  useEffect(() => {
    // Fetch College News
    api.getNews({ limit: 4 })
      .then(res => {
        if (res.success) setNews(res.data || []);
      })
      .catch(() => {});

    // Fetch Student suggestions
    if (user) {
      api.getFriends()
        .then(res => {
          if (res.success && res.data?.suggestions) {
            setSuggestions(res.data.suggestions.slice(0, 3));
          }
        })
        .catch(() => {});
    }
  }, [user]);

  const handleConnect = async (targetId, name) => {
    if (!user) {
      showToast('Please sign in to connect with students', 'error');
      return;
    }
    setConnectingIds(prev => new Set(prev).add(targetId));
    try {
      await api.sendFriendRequest(targetId);
      setConnectedIds(prev => new Set(prev).add(targetId));
      showToast(`Connection request sent to ${name}!`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to send request', 'error');
    } finally {
      setConnectingIds(prev => {
        const next = new Set(prev);
        next.delete(targetId);
        return next;
      });
    }
  };

  return (
    <aside className="layout-rightbar" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* College News Card (As requested in design specs) */}
      <div className="card" style={{ padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Newspaper size={18} color="var(--accent)" />
            <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>College News</h4>
          </div>
          <button
            onClick={onViewAllNews}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent)',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '2px'
            }}
          >
            <span>View All</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {news.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectNews(item)}
              style={{
                display: 'flex',
                gap: '12px',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                transition: 'background-color 0.15s ease'
              }}
              className="news-item-hover"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <span className="badge badge-accent" style={{ fontSize: '9px', padding: '2px 6px', marginBottom: '4px' }}>
                  {item.category}
                </span>
                <h5 style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--text-primary)',
                  lineHeight: '1.3',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  marginBottom: '4px'
                }}>
                  {item.title}
                </h5>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-muted)' }}>
                  <Clock size={11} />
                  <span>{item.read_time || '2 min read'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* People You May Know */}
      {suggestions.length > 0 && (
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserPlus size={16} color="var(--accent)" />
              <h4 style={{ fontSize: '14px', fontWeight: '700' }}>People You May Know</h4>
            </div>
            <button
              onClick={() => setActivePage('explore')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '11.5px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Find More
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {suggestions.map((student) => {
              const isSent = connectedIds.has(student.id);
              const isLoading = connectingIds.has(student.id);

              return (
                <div
                  key={student.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, cursor: 'pointer' }}
                    onClick={() => setActivePage('explore')}
                  >
                    <Avatar src={student.avatar} name={student.name} size={40} />
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {student.name}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {student.branch}
                      </p>
                    </div>
                  </div>

                  <button
                    disabled={isSent || isLoading}
                    onClick={() => handleConnect(student.id, student.name)}
                    className={`btn btn-sm ${isSent ? 'btn-secondary' : 'btn-outline'}`}
                    style={{ padding: '5px 10px', fontSize: '11.5px', flexShrink: 0 }}
                  >
                    {isSent ? (
                      <>
                        <Check size={12} />
                        <span>Sent</span>
                      </>
                    ) : (
                      <span>+ Connect</span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Featured Campus Hackathon Spotlight */}
      <div className="card" style={{
        padding: '16px',
        background: 'linear-gradient(145deg, rgba(229, 9, 20, 0.12) 0%, rgba(20, 26, 39, 0.9) 100%)',
        border: '1px solid rgba(229, 9, 20, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Flame size={16} color="var(--accent)" />
          <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#ff4d5a' }}>
            Flagship Event
          </span>
        </div>
        <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '6px' }}>HackCampus 2026</h4>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
          36-Hour National Hackathon with $10,000 in prizes. Registrations closing soon!
        </p>
        <button
          onClick={() => setActivePage('events')}
          className="btn btn-primary btn-sm"
          style={{ width: '100%' }}
        >
          View Hackathon Details
        </button>
      </div>
    </aside>
  );
}
