import React, { useState, useEffect } from 'react';
import { Users, UserCheck, UserPlus, Clock, MessageSquare, Trash2, Check, X, Shield } from 'lucide-react';
import Avatar from '../components/common/Avatar';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export default function FriendsPage({ onSelectUser, onMessageUser }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('all'); // 'all', 'requests', 'sent', 'suggestions'
  const [data, setData] = useState({ friends: [], receivedRequests: [], sentRequests: [], suggestions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFriendsData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadFriendsData = async () => {
    setLoading(true);
    try {
      const res = await api.getFriends();
      if (res.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Failed to load friends:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (senderId, action, name) => {
    try {
      const res = await api.respondFriendRequest(senderId, action);
      if (res.success) {
        showToast(action === 'accept' ? `Connected with ${name}!` : `Request declined`, 'info');
        loadFriendsData();
      }
    } catch (err) {
      showToast(err.message || 'Action failed', 'error');
    }
  };

  const handleRemoveFriend = async (targetId, name) => {
    if (window.confirm(`Are you sure you want to remove ${name} from your connections?`)) {
      try {
        const res = await api.removeFriend(targetId);
        if (res.success) {
          showToast(`Removed connection with ${name}`, 'info');
          loadFriendsData();
        }
      } catch (err) {
        showToast(err.message || 'Failed to remove', 'error');
      }
    }
  };

  const handleSendRequest = async (targetId, name) => {
    try {
      const res = await api.sendFriendRequest(targetId);
      if (res.success) {
        showToast(`Connection request sent to ${name}!`, 'success');
        loadFriendsData();
      }
    } catch (err) {
      showToast(err.message || 'Failed to send request', 'error');
    }
  };

  if (!user) {
    return (
      <div className="layout-content">
        <EmptyState
          icon={Users}
          title="Sign in to view your Connections"
          description="Build your university professional & campus network."
          actionText="Sign In"
          onAction={() => openAuthModal('login')}
        />
      </div>
    );
  }

  const tabs = [
    { id: 'all', label: `My Connections (${data.friends.length})`, icon: Users },
    { id: 'requests', label: `Received (${data.receivedRequests.length})`, icon: UserCheck },
    { id: 'sent', label: `Sent (${data.sentRequests.length})`, icon: Clock },
    { id: 'suggestions', label: 'Discover Students', icon: UserPlus }
  ];

  return (
    <div className="layout-content">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Users size={24} color="var(--accent)" />
          <h1 style={{ fontSize: '26px', fontWeight: '800' }}>Campus Network & Connections</h1>
        </div>
        <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)' }}>
          Manage your campus friendships, review connection requests, and discover students sharing your interests.
        </p>
      </div>

      {/* Tabs Row */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '12px',
        marginBottom: '24px',
        overflowX: 'auto'
      }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                border: isActive ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                backgroundColor: isActive ? 'var(--accent-light)' : 'var(--bg-card)',
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isActive ? '700' : '500',
                fontSize: '13.5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content for Tabs */}
      {loading ? (
        <SkeletonLoader type="student" count={4} />
      ) : activeTab === 'all' ? (
        data.friends.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No connections yet"
            description="Start connecting with classmates, club leads, and researchers from your university!"
            actionText="Find Students to Connect"
            onAction={() => setActiveTab('suggestions')}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {data.friends.map((f) => (
              <div key={f.id} className="card animate-fade-in" style={{ padding: '18px', display: 'flex', gap: '14px', alignItems: 'center' }}>
                <div style={{ cursor: 'pointer' }} onClick={() => onSelectUser && onSelectUser(f.id)}>
                  <Avatar src={f.avatar} name={f.name} size={50} isOnline={true} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', cursor: 'pointer' }}
                    onClick={() => onSelectUser && onSelectUser(f.id)}
                  >
                    {f.name}
                  </h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{f.branch} • {f.year}</p>
                  <p style={{ fontSize: '11px', color: 'var(--accent)', marginTop: '2px' }}>{f.student_id}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <button
                    onClick={() => onMessageUser && onMessageUser(f.id)}
                    className="btn btn-primary btn-sm"
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                    title="Send Message"
                  >
                    <MessageSquare size={13} />
                    <span>Chat</span>
                  </button>
                  <button
                    onClick={() => handleRemoveFriend(f.id, f.name)}
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '4px 8px', fontSize: '11px', color: 'var(--text-muted)' }}
                    title="Remove connection"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'requests' ? (
        data.receivedRequests.length === 0 ? (
          <EmptyState
            icon={UserCheck}
            title="No pending requests"
            description="You are all caught up on your incoming connection invitations."
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
            {data.receivedRequests.map((r) => (
              <div key={r.id} className="card animate-fade-in" style={{ padding: '18px' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
                  <Avatar src={r.avatar} name={r.name} size={48} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '15px', fontWeight: '700' }}>{r.name}</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.branch} • {r.year}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>{r.bio}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => handleRespond(r.id, 'accept', r.name)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Check size={14} />
                    <span>Accept Request</span>
                  </button>
                  <button
                    onClick={() => handleRespond(r.id, 'reject', r.name)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    <X size={14} />
                    <span>Decline</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'sent' ? (
        data.sentRequests.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="No sent requests pending"
            description="You haven't sent any pending connection requests."
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {data.sentRequests.map((s) => (
              <div key={s.id} className="card animate-fade-in" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Avatar src={s.avatar} name={s.name} size={42} />
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '700' }}>{s.name}</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.branch}</p>
                  </div>
                </div>
                <span className="badge badge-secondary" style={{ fontSize: '11px' }}>
                  Pending
                </span>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Suggestions tab */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {data.suggestions.map((sug) => (
            <div key={sug.id} className="card card-interactive animate-fade-in" style={{ padding: '18px', textAlign: 'center' }}>
              <div style={{ margin: '0 auto 10px auto' }}>
                <Avatar src={sug.avatar} name={sug.name} size={56} />
              </div>
              <h4 style={{ fontSize: '15.5px', fontWeight: '700', marginBottom: '2px' }}>{sug.name}</h4>
              <p style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: '600', marginBottom: '8px' }}>{sug.branch}</p>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '14px', height: '36px', overflow: 'hidden' }}>
                {sug.bio || 'Student at University'}
              </p>
              <button
                onClick={() => handleSendRequest(sug.id, sug.name)}
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
              >
                <UserPlus size={14} />
                <span>Connect</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
