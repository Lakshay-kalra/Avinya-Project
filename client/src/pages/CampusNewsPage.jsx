import React, { useEffect, useState } from 'react';
import { Newspaper, Clock } from 'lucide-react';
import { api } from '../services/api';

export default function CampusNewsPage({ onSelectNews }) {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    api.getNews({ limit: 30 })
      .then((res) => res.success && setNews(res.data || []))
      .catch(() => {});
  }, []);

  const categories = ['all', ...new Set(news.map((n) => n.category).filter(Boolean))];
  const filtered = category === 'all' ? news : news.filter((n) => n.category === category);

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <Newspaper size={22} color="var(--primary)" />
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Campus News & Announcements</h1>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Official university notices, academic updates, and campus stories.
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button key={cat} className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline'}`} onClick={() => setCategory(cat)}>
              {cat === 'all' ? 'All News' : cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '16px' }}>
        {filtered.map((item) => (
          <article key={item.id} className="card card-interactive" style={{ overflow: 'hidden', cursor: 'pointer' }} onClick={() => onSelectNews?.(item)}>
            {item.image && <img src={item.image} alt={item.title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />}
            <div style={{ padding: '18px' }}>
              <span className="badge badge-accent">{item.category}</span>
              <h3 style={{ fontSize: '16px', fontWeight: '700', margin: '8px 0 6px' }}>{item.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{item.summary}</p>
              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={12} /> {item.read_time || '3 min read'} · {item.author}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
