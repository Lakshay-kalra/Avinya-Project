import React, { useEffect, useState } from 'react';
import { Bell, CheckCheck, SlidersHorizontal } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function NotificationsPage() {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [prefs, setPrefs] = useState({ social: true, academic: true, events: true, clubs: true });

  useEffect(() => {
    if (!user) return;
    api.getNotifications().then((r) => r.success && setNotifications(r.data.notifications || [])).catch(() => {});
    api.getNotificationPreferences().then((r) => r.success && setPrefs(r.data)).catch(() => {});
  }, [user]);

  const handleMarkAllRead = async () => {
    await api.markNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: 1 })));
    showToast('All notifications marked as read', 'success');
  };

  const togglePref = async (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    await api.updateNotificationPreferences(next);
    showToast('Notification preferences updated', 'success');
  };

  if (!user) {
    return (
      <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
        <Bell size={34} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
        <h2>Sign in to view Notifications</h2>
        <button className="btn btn-primary" style={{ marginTop: '14px' }} onClick={() => openAuthModal('login')}>Sign In</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Notifications</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Social activity, academic resources, club announcements, and event reminders.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={handleMarkAllRead}>
          <CheckCheck size={14} /> Mark All Read
        </button>
      </div>

      <div className="card" style={{ padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontWeight: '700', fontSize: '14px' }}>
          <SlidersHorizontal size={15} color="var(--primary)" /> Notification Preferences
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {[
            ['social', 'Social & Mentions'],
            ['academic', 'Knowledge & Subjects'],
            ['events', 'Event Reminders'],
            ['clubs', 'Club Announcements'],
          ].map(([key, label]) => (
            <label key={key} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
              <input type="checkbox" checked={Boolean(prefs[key])} onChange={() => togglePref(key)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: '12px' }}>
        {notifications.length === 0 ? (
          <p style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13.5px' }}>You are all caught up!</p>
        ) : (
          notifications.map((n) => (
            <div key={n.id} style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', background: n.is_read ? 'transparent' : 'var(--primary-soft)', borderRadius: '8px', marginBottom: '4px' }}>
              <div style={{ fontSize: '13.5px', fontWeight: n.is_read ? '500' : '700' }}>{n.message}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{n.type.replace('_', ' ')}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
