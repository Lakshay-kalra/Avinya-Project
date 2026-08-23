import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

export default function CopyrightPage() {
  return (
    <div className="layout-content">
      <div className="card animate-fade-in" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <ShieldCheck size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Copyright, Terms & Campus Guidelines</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
          Policies governing student conduct, intellectual property, and community guidelines on UConnect.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7' }}>
          <section>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
              1. Community Guidelines & Code of Conduct
            </h3>
            <p>
              UConnect is dedicated to maintaining a safe, inclusive, and professional environment for all university students, faculty, and campus organizations. Harassment, hate speech, plagiarism, and unauthorized commercial solicitation will result in account suspension.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
              2. Intellectual Property & Student Work
            </h3>
            <p>
              Students retain 100% intellectual property ownership of all project repositories, research papers, design mockups, audio tracks, and hackathon prototypes shared on UConnect.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
              3. Data Privacy & University Email Verification
            </h3>
            <p>
              Accounts are tied to authenticated institutional email domains. Student private data, connection graphs, and messages are encrypted and never sold to third parties.
            </p>
          </section>

          <div style={{
            marginTop: '16px',
            padding: '16px 20px',
            backgroundColor: 'var(--bg-input)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-color)',
            fontSize: '13px'
          }}>
            <p style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
              © 2026 UConnect Platform • All Rights Reserved
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              Version 1.0.0 (Spring 2026 Campus Release). Built with React & Node.js.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
