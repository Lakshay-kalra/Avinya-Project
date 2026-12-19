import React from 'react';
import { Sparkles, Shield, Users, Layers, Zap, GraduationCap } from 'lucide-react';
import AviniqLogo from '../components/common/AviniqLogo';

export default function AboutPage() {
  return (
    <div className="layout-content">
      <div className="card animate-fade-in" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--accent-light)',
          color: 'var(--accent)',
          fontSize: '12px',
          fontWeight: '700',
          marginBottom: '16px'
        }}>
          <Sparkles size={15} />
          <span>ABOUT AVINIQ</span>
        </div>

        <div style={{ marginBottom: '18px' }}>
          <AviniqLogo size="md" tone="auto" showTagline={true} />
        </div>

        <h1 style={{ fontSize: '32px', fontWeight: '900', marginBottom: '14px', lineHeight: '1.2' }}>
          The Unified Social & Community OS for Universities
        </h1>

        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '28px', maxWidth: '850px' }}>
          <strong>AVINIQ</strong> bridges the gap between campus academics, student clubs, hackathons, and day-to-day social connection. Combining the networking power of LinkedIn, the visual community feel of Instagram, and the club ecosystem of university portals, AVINIQ is tailored specifically for modern university ecosystems.
        </p>

        {/* Value Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '32px' }}>
          <div style={{ padding: '20px', backgroundColor: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <Users size={24} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px' }}>Student Networking</h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Connect with classmates across branches, find teammates for hackathons, share skillsets, and mentor freshers.
            </p>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <Layers size={24} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px' }}>Club & Fest Ecosystem</h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Centralized hub for all registered student societies, meeting times, workshops, leadership rosters, and live announcements.
            </p>
          </div>

          <div style={{ padding: '20px', backgroundColor: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <Zap size={24} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px' }}>Events & Hackathons</h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              One-click RSVP for campus fests, guest keynotes, robotics battles, and technical workshops with live headcount tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

