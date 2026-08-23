import React, { useState, useEffect } from 'react';
import { Utensils, Search, Coffee, Pizza, Sparkles, MapPin } from 'lucide-react';
import FoodCard from '../components/food/FoodCard';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { api } from '../services/api';

export default function FoodPage() {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Campus Food' },
    { id: 'Multi-Cuisine', label: 'Central Canteen' },
    { id: 'Chinese', label: 'Chinese & Asian' },
    { id: 'Cafe', label: 'Coffee & Bakery' },
    { id: 'Fast Food', label: 'Late Night Maggi' },
    { id: 'Italian', label: 'Pizza & Pasta' },
    { id: 'Healthy', label: 'Juices & Smoothies' }
  ];

  useEffect(() => {
    loadFoodVenues();
  }, [selectedCategory, searchQuery]);

  const loadFoodVenues = async () => {
    setLoading(true);
    try {
      const res = await api.getFoodVenues({
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        search: searchQuery.trim() || undefined
      });
      if (res.success) {
        setVenues(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load food venues:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout-content">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Utensils size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Campus Food & Canteens</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
          Explore campus food courts, late-night chai spots, cafes, reviews, and popular student dishes.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ padding: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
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
              placeholder="Search dishes or canteen names..."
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

      {/* Food Cards Grid */}
      {loading ? (
        <SkeletonLoader type="student" count={6} />
      ) : venues.length === 0 ? (
        <EmptyState
          icon={Utensils}
          title="No food spots found"
          description="Try broadening your category filter or search keywords."
          actionText="Clear Filters"
          onAction={() => { setSelectedCategory('all'); setSearchQuery(''); }}
        />
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: '20px'
        }}>
          {venues.map((venue) => (
            <FoodCard key={venue.id} venue={venue} />
          ))}
        </div>
      )}
    </div>
  );
}
