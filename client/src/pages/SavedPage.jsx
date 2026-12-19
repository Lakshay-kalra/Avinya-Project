import React, { useEffect, useState } from 'react';
import { Bookmark, ExternalLink, MessageSquare, FileText } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/common/EmptyState';

export default function SavedPage({ onNavigate }) {
  const { user, openAuthModal } = useAuth();
  const [tab, setTab] = useState('all');
  const [saved, setSaved] = useState({ posts: [], resources: [], discussions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    api.getSavedItems()
      .then((res) => res.success && setSaved(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
        <Bookmark size={36} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
        <h2>Sign in to view your Saved items</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '8px 0 18px' }}>
          Bookmark posts, academic resources, and discussions across AVINIQ.
        </p>
        <button className="btn btn-primary" onClick={() => openAuthModal('login')}>Sign In</button>
      </div>
    );
  }

  const total = saved.posts.length + saved.resources.length + saved.discussions.length;

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="card" style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Saved Bookmarks</h1>
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', margin: '4px 0 16px' }}>
          Unified bookmarks for posts, study resources, and academic discussions.
        </p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            ['all', `All (${total})`],
            ['posts', `Posts (${saved.posts.length})`],
            ['resources', `Resources (${saved.resources.length})`],
            ['discussions', `Discussions (${saved.discussions.length})`],
          ].map(([id, label]) => (
            <button key={id} className={`btn btn-sm ${tab === id ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {!loading && total === 0 && (
        <EmptyState
          icon={Bookmark}
          title="No saved items yet"
          description="Bookmark posts, notes, or discussions from Home and Knowledge to keep them handy."
          actionLabel="Explore Knowledge"
          onAction={() => onNavigate?.('knowledge')}
        />
      )}

      {(tab === 'all' || tab === 'resources') && saved.resources.map((r) => (
        <div key={`res-${r.id}`} className="card" style={{ padding: '18px' }}>
          <span className="badge badge-accent">{r.subject_name} Â· Resource</span>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginTop: '8px' }}>{r.title}</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '6px 0' }}>{r.description}</p>
          {r.url && (
            <a href={r.url} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm" style={{ marginTop: '6px' }}>
              Open <ExternalLink size={13} />
            </a>
          )}
        </div>
      ))}

      {(tab === 'all' || tab === 'discussions') && saved.discussions.map((d) => (
        <div key={`disc-${d.id}`} className="card" style={{ padding: '18px' }}>
          <span className="badge badge-secondary"><MessageSquare size={11} /> Discussion</span>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginTop: '8px' }}>{d.title}</h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>{d.body}</p>
        </div>
      ))}

      {(tab === 'all' || tab === 'posts') && saved.posts.map((p) => (
        <div key={`post-${p.id}`} className="card" style={{ padding: '18px' }}>
          <span className="badge badge-secondary"><FileText size={11} /> Post by {p.author_name}</span>
          <p style={{ fontSize: '13.5px', color: 'var(--text-primary)', marginTop: '8px' }}>{p.content}</p>
        </div>
      ))}
    </div>
  );
}

