import React from 'react';
import { Star, MapPin, Clock, Phone, Utensils } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function FoodCard({ venue }) {
  const { showToast } = useToast();

  const handleCall = () => {
    if (venue.phone) {
      navigator.clipboard.writeText(venue.phone);
      showToast(`Phone number ${venue.phone} copied!`, 'success');
    }
  };

  return (
    <div
      className="card card-interactive animate-fade-in"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
    >
      {/* Banner */}
      <div style={{
        height: '140px',
        background: `url(${venue.image}) center/cover no-repeat`,
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(7,9,14,0.85) 100%)'
        }} />

        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          display: 'flex',
          gap: '6px'
        }}>
          <span className="badge badge-accent" style={{ fontSize: '10px' }}>
            {venue.category}
          </span>
          <span className="badge" style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: '#ffffff', fontSize: '10px' }}>
            {venue.price_range}
          </span>
        </div>

        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          backgroundColor: 'rgba(0,0,0,0.7)',
          padding: '4px 8px',
          borderRadius: 'var(--radius-full)',
          fontSize: '12px',
          fontWeight: '700',
          color: '#fbbf24'
        }}>
          <Star size={13} fill="#fbbf24" />
          <span>{venue.rating}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <h4 style={{ fontSize: '16.5px', fontWeight: '800', color: 'var(--text-primary)' }}>
            {venue.name}
          </h4>
          <span className="badge badge-success" style={{ fontSize: '10px' }}>
            {venue.status}
          </span>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '12.5px',
          color: 'var(--text-muted)',
          marginBottom: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={13} color="var(--accent)" />
            <span>{venue.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={13} color="var(--accent)" />
            <span>{venue.timing}</span>
          </div>
        </div>

        {/* Popular Dishes */}
        {venue.popular_dishes && venue.popular_dishes.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
              Student Favorites:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {venue.popular_dishes.map((dish) => (
                <span
                  key={dish}
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--bg-input)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  {dish}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
          <button
            onClick={handleCall}
            className="btn btn-outline btn-sm"
            style={{ flex: 1 }}
          >
            <Phone size={13} />
            <span>Contact / Order</span>
          </button>
        </div>
      </div>
    </div>
  );
}
