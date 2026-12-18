import React, { useState, useEffect } from 'react';
import { Newspaper, Flame, ChevronRight, Clock } from 'lucide-react';
import { api } from '../../services/api';

export default function Rightbar({ onSelectNews, onViewAllNews, setActivePage }) {
  const [news, setNews] = useState([]);

  useEffect(() => {
    api.getNews({ limit: 4 })
      .then((res) => {
        if (res.success) setNews(res.data || []);
      })
      .catch(() => {});
  }, []);

  return (
    <aside className="layout-rightbar" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* College News Card */}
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

      {/* Featured Campus Hackathon Spotlight */}
      <div className="card" style={{
        padding: '16px',
        background: '#171717',
        border: '1px solid #292929',
        color: '#FFFFFF'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Flame size={16} color="#C90012" />
          <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#C90012' }}>
            Flagship Event
          </span>
        </div>
        <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '6px', color: '#FFFFFF' }}>HackCampus 2026</h4>
        <p style={{ fontSize: '12px', color: '#CCCCCC', marginBottom: '12px' }}>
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
