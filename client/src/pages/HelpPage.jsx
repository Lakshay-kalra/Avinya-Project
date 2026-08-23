import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Mail, Shield, MessageCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function HelpPage() {
  const { showToast } = useToast();
  const [openIndex, setOpenIndex] = useState(0);
  const [supportMessage, setSupportMessage] = useState('');

  const faqs = [
    {
      q: 'How do I connect with students on campus?',
      a: 'Navigate to the Explore or Friends page, browse student cards by branch or skills, and click the "+ Connect" button. Once the student accepts your invitation, they will appear under your connections.'
    },
    {
      q: 'How can I register for Hackathons or Fest events?',
      a: 'Browse the Events page or the Featured Banner on the Home page, click on the event card, and select "RSVP / Attend" to reserve your student entry.'
    },
    {
      q: 'Can club leads create announcements and manage members?',
      a: 'Yes! Club admins and leads can post club announcements tagged with their society name and track attending members for their scheduled workshops.'
    },
    {
      q: 'How do I switch between dark, light, and system themes?',
      a: 'Click on the Moon/Sun icon on the top right navigation bar to choose your preferred appearance. Your preference is automatically remembered.'
    }
  ];

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;
    showToast('Support ticket sent to Campus Administration!', 'success');
    setSupportMessage('');
  };

  return (
    <div className="layout-content">
      <div className="card animate-fade-in" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <HelpCircle size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Help & Campus Support Center</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
          Frequently asked questions, campus platform guidelines, and technical help desk.
        </p>

        {/* FAQ Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                style={{
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden'
                }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  style={{
                    width: '100%',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '15px',
                    fontWeight: '700',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} color="var(--accent)" /> : <ChevronDown size={18} />}
                </button>
                {isOpen && (
                  <div style={{ padding: '0 16px 16px 16px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Support Form */}
        <div style={{
          padding: '24px',
          backgroundColor: 'var(--bg-input)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mail size={18} color="var(--accent)" />
            <span>Need further assistance?</span>
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            Send a query directly to the campus technical and student council team.
          </p>

          <form onSubmit={handleSupportSubmit} style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="Describe your issue or question..."
              value={supportMessage}
              onChange={(e) => setSupportMessage(e.target.value)}
              className="form-input"
              style={{ flex: 1 }}
            />
            <button type="submit" disabled={!supportMessage.trim()} className="btn btn-primary btn-sm">
              Send Ticket
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
