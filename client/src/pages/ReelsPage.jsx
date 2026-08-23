import React, { useState, useEffect } from 'react';
import { Video, Sparkles, Flame, Plus } from 'lucide-react';
import ReelCard from '../components/reels/ReelCard';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function ReelsPage({ onSelectUser }) {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReels();
  }, []);

  const loadReels = async () => {
    setLoading(true);
    try {
      const res = await api.getReels();
      if (res.success) {
        setReels(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load reels:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-content">
      {/* Header */}
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Video size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Campus Reels & Shorts</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
          Short-form videos capturing student projects, jam sessions, fest highlights, and daily campus moments.
        </p>
      </div>

      {/* Reels Grid / Vertical Feed */}
      {loading ? (
        <SkeletonLoader type="student" count={2} />
      ) : reels.length === 0 ? (
        <EmptyState
          icon={Video}
          title="No campus reels yet"
          description="Campus reels will appear here as students upload short clips!"
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 380px))',
          justifyContent: 'center',
          gap: '28px'
        }}>
          {reels.map((reel) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              onSelectUser={onSelectUser}
            />
          ))}
        </div>
      )}
    </div>
  );
}
