import React, { useState } from 'react';
import { UserPlus, Check, Clock, MessageSquare, ExternalLink } from 'lucide-react';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function StudentCard({ student, onSelectUser, onMessageUser }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [status, setStatus] = useState(student.friendship_status); // null, 'pending', 'accepted'
  const [loading, setLoading] = useState(false);

  const handleConnect = async (e) => {
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }

    if (status === 'accepted' && onMessageUser) {
      onMessageUser(student.id);
      return;
    }

    if (status === 'pending') {
      showToast('Connection request is already pending.', 'info');
      return;
    }

    setLoading(true);
    try {
      const res = await api.sendFriendRequest(student.id);
      if (res.success) {
        setStatus('pending');
        showToast(`Request sent to ${student.name}`, 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to send request', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card card-interactive animate-fade-in"
      onClick={() => onSelectUser && onSelectUser(student.id)}
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer'
      }}
    >
      {/* Mini Cover Header */}
      <div style={{
        height: '64px',
        background: student.cover_image
          ? `url(${student.cover_image}) center/cover no-repeat`
          : 'linear-gradient(135deg, rgba(229, 9, 20, 0.4) 0%, rgba(20, 26, 39, 0.8) 100%)',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          top: '8px',
          right: '8px'
        }}>
          <span className="badge badge-secondary" style={{ backdropFilter: 'blur(8px)', fontSize: '10px' }}>
            {student.student_id}
          </span>
        </div>
      </div>

      {/* Profile Body */}
      <div style={{ padding: '0 18px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ marginTop: '-32px', marginBottom: '10px' }}>
          <Avatar src={student.avatar} name={student.name} size={64} isOnline={true} />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '2px' }}>
            {student.name}
          </h4>
          <p style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: '600' }}>
            {student.branch} • {student.year}
          </p>
        </div>

        <p style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: '1.4',
          marginBottom: '14px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1
        }}>
          {student.bio || 'Student at University'}
        </p>

        {/* Skills Chips */}
        {student.skills && student.skills.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
            {student.skills.slice(0, 3).map((sk) => (
              <span key={sk} style={{
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--bg-input)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)'
              }}>
                {sk}
              </span>
            ))}
            {student.skills.length > 3 && (
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', alignSelf: 'center' }}>
                +{student.skills.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Action Button */}
        <div style={{ marginTop: 'auto' }}>
          {student.is_self ? (
            <button
              disabled
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', opacity: 0.7 }}
            >
              You
            </button>
          ) : (
            <button
              onClick={handleConnect}
              disabled={loading}
              className={`btn btn-sm ${
                status === 'accepted'
                  ? 'btn-secondary'
                  : status === 'pending'
                  ? 'btn-outline'
                  : 'btn-primary'
              }`}
              style={{ width: '100%' }}
            >
              {status === 'accepted' ? (
                <>
                  <MessageSquare size={14} color="var(--accent)" />
                  <span>Message</span>
                </>
              ) : status === 'pending' ? (
                <>
                  <Clock size={14} />
                  <span>Pending Request</span>
                </>
              ) : (
                <>
                  <UserPlus size={14} />
                  <span>Connect</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
