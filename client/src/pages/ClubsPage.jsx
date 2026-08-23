import React, { useState, useEffect } from 'react';
import { Layers, Search, Plus, Filter, Sparkles } from 'lucide-react';
import ClubCard from '../components/clubs/ClubCard';
import ClubDetailModal from '../components/clubs/ClubDetailModal';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function ClubsPage({ onSelectClubDirect }) {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeClubModalId, setActiveClubModalId] = useState(null);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'Technical', label: 'Technical' },
    { id: 'Cultural', label: 'Cultural & Music' },
    { id: 'Entrepreneurship', label: 'E-Cell & Startups' },
    { id: 'Arts', label: 'Design & Arts' },
    { id: 'Sports', label: 'Sports & Athletics' }
  ];

  useEffect(() => {
    loadClubs();
  }, [selectedCategory, searchQuery]);

  const loadClubs = async () => {
    setLoading(true);
    try {
      const res = await api.getClubs({
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        search: searchQuery.trim() || undefined
      });
      if (res.success) {
        setClubs(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load clubs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectClub = (club) => {
    setActiveClubModalId(club.id);
  };

  return (
    <div className="layout-content">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Layers size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Campus Clubs & Societies</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
          Join technical societies, cultural bands, hackathon squads, sports clubs, and startup incubators.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 14px',
            minWidth: '240px',
            flex: 1
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search clubs by name or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '13px',
                width: '100%'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {categories.map((c) => {
              const isSelected = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                    backgroundColor: isSelected ? 'var(--accent-light)' : 'var(--bg-card)',
                    color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                    fontWeight: isSelected ? '700' : '500',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clubs Grid */}
      {loading ? (
        <SkeletonLoader type="student" count={6} />
      ) : clubs.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No clubs found"
          description="Try changing your search or category filter to discover other campus communities."
          actionText="Clear Filters"
          onAction={() => { setSelectedCategory('all'); setSearchQuery(''); }}
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {clubs.map((club) => (
            <ClubCard
              key={club.id}
              club={club}
              onSelectClub={handleSelectClub}
            />
          ))}
        </div>
      )}

      {/* Club Detail Modal */}
      <ClubDetailModal
        clubId={activeClubModalId}
        isOpen={!!activeClubModalId}
        onClose={() => setActiveClubModalId(null)}
      />
    </div>
  );
}
