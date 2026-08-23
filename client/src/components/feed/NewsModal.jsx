import React from 'react';
import { Calendar, Clock, User, Share2, Tag } from 'lucide-react';
import Modal from '../common/Modal';
import { useToast } from '../../context/ToastContext';

export default function NewsModal({ article, isOpen, onClose }) {
  const { showToast } = useToast();

  if (!article) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Article link copied to clipboard!', 'success');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="College News" maxWidth="680px">
      <div>
        {article.image && (
          <div style={{
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            marginBottom: '18px',
            maxHeight: '300px'
          }}>
            <img
              src={article.image}
              alt={article.title}
              style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span className="badge badge-accent">{article.category}</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>•</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
            <Clock size={13} />
            <span>{article.read_time || '3 min read'}</span>
          </div>
        </div>

        <h2 style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.3', marginBottom: '14px', color: 'var(--text-primary)' }}>
          {article.title}
        </h2>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: '14px',
          borderBottom: '1px solid var(--border-color)',
          marginBottom: '18px',
          fontSize: '13px',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <User size={15} color="var(--accent)" />
            <span>{article.author || 'University Press Office'}</span>
          </div>
          <button
            onClick={handleShare}
            className="btn btn-outline btn-sm"
            style={{ padding: '4px 10px', fontSize: '12px' }}
          >
            <Share2 size={13} />
            <span>Share</span>
          </button>
        </div>

        <p style={{
          fontSize: '15.5px',
          fontWeight: '500',
          color: 'var(--text-primary)',
          lineHeight: '1.6',
          marginBottom: '16px',
          borderLeft: '3px solid var(--accent)',
          paddingLeft: '14px'
        }}>
          {article.summary}
        </p>

        <div style={{
          fontSize: '14.5px',
          color: 'var(--text-secondary)',
          lineHeight: '1.8',
          whiteSpace: 'pre-line'
        }}>
          {article.content}
        </div>
      </div>
    </Modal>
  );
}
