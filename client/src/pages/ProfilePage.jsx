import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  BookOpen, 
  Briefcase, 
  Award, 
  Edit3, 
  UserPlus, 
  MessageSquare, 
  Calendar, 
  Layers, 
  Check, 
  Sparkles,
  Code,
  Heart
} from 'lucide-react';
import Avatar from '../components/common/Avatar';
import PostCard from '../components/feed/PostCard';
import Modal from '../components/common/Modal';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export default function ProfilePage({ profileUserId, onMessageUser }) {
  const { user: authUser, updateUser, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const targetUserId = profileUserId || authUser?.id;
  const isOwnProfile = authUser && (!profileUserId || authUser.id === parseInt(profileUserId));

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about'); // 'about', 'posts', 'clubs', 'skills'
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Edit Form State
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editBranch, setEditBranch] = useState('');
  const [editYear, setEditYear] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const [editCover, setEditCover] = useState('');
  const [editSkills, setEditSkills] = useState('');
  const [editInterests, setEditInterests] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (targetUserId) {
      loadProfile(targetUserId);
    } else {
      setLoading(false);
    }
  }, [targetUserId]);

  const loadProfile = async (id) => {
    setLoading(true);
    try {
      const res = await api.getUserById(id);
      if (res.success) {
        setProfile(res.data);
        setEditName(res.data.name || '');
        setEditBio(res.data.bio || '');
        setEditBranch(res.data.branch || '');
        setEditYear(res.data.year || '');
        setEditAvatar(res.data.avatar || '');
        setEditCover(res.data.cover_image || '');
        setEditSkills((res.data.skills || []).join(', '));
        setEditInterests((res.data.interests || []).join(', '));
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const skillsArray = editSkills.split(',').map(s => s.trim()).filter(Boolean);
      const interestsArray = editInterests.split(',').map(s => s.trim()).filter(Boolean);

      const res = await api.updateProfile({
        name: editName,
        bio: editBio,
        branch: editBranch,
        year: editYear,
        avatar: editAvatar,
        cover_image: editCover,
        skills: skillsArray,
        interests: interestsArray
      });

      if (res.success) {
        setProfile(prev => ({
          ...prev,
          ...res.data,
          skills: skillsArray,
          interests: interestsArray
        }));
        updateUser(res.data);
        showToast('Profile updated successfully!', 'success');
        setIsEditOpen(false);
      }
    } catch (err) {
      showToast(err.message || 'Failed to update profile', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleConnect = async () => {
    if (!authUser) {
      openAuthModal('login');
      return;
    }
    try {
      const res = await api.sendFriendRequest(profile.id);
      if (res.success) {
        setProfile(prev => ({ ...prev, friendship_status: 'pending' }));
        showToast('Connection request sent!', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to send request', 'error');
    }
  };

  if (!targetUserId && !authUser) {
    return (
      <div className="layout-content">
        <EmptyState
          icon={User}
          title="Sign in to view your Profile"
          description="Log in to check your campus activity, joined clubs, and friends."
          actionText="Sign In"
          onAction={() => openAuthModal('login')}
        />
      </div>
    );
  }

  if (loading || !profile) {
    return (
      <div className="layout-content">
        <SkeletonLoader type="student" count={2} />
      </div>
    );
  }

  return (
    <div className="layout-content">
      {/* Cover and Header Banner */}
      <div className="card animate-fade-in" style={{ overflow: 'hidden', marginBottom: '24px' }}>
        {/* Cover Photo */}
        <div style={{
          height: '200px',
          background: profile.cover_image
            ? `url(${profile.cover_image}) center/cover no-repeat`
            : 'linear-gradient(135deg, rgba(229, 9, 20, 0.4) 0%, rgba(20, 26, 39, 0.8) 100%)',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(7,9,14,0.85) 100%)'
          }} />
        </div>

        {/* Profile Info Bar */}
        <div style={{ padding: '0 28px 24px 28px' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginTop: '-50px',
            marginBottom: '16px',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '18px' }}>
              <div style={{
                border: '4px solid var(--bg-card)',
                borderRadius: '50%',
                boxShadow: 'var(--shadow-md)',
                backgroundColor: 'var(--bg-card)'
              }}>
                <Avatar src={profile.avatar} name={profile.name} size={96} isOnline={true} />
              </div>
              <div style={{ marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h1 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)' }}>
                    {profile.name}
                  </h1>
                  <span className="badge badge-accent" style={{ fontSize: '11px' }}>
                    {profile.student_id}
                  </span>
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  {profile.branch} • {profile.year}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '6px' }}>
              {isOwnProfile ? (
                <button
                  onClick={() => setIsEditOpen(true)}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Edit3 size={15} />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <>
                  {profile.friendship_status === 'accepted' ? (
                    <button
                      onClick={() => onMessageUser && onMessageUser(profile.id)}
                      className="btn btn-primary btn-sm"
                    >
                      <MessageSquare size={15} />
                      <span>Message</span>
                    </button>
                  ) : profile.friendship_status === 'pending' ? (
                    <button disabled className="btn btn-secondary btn-sm">
                      <Check size={14} />
                      <span>Request Sent</span>
                    </button>
                  ) : (
                    <button onClick={handleConnect} className="btn btn-primary btn-sm">
                      <UserPlus size={15} />
                      <span>Connect</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Bio text */}
          <p style={{
            fontSize: '14.5px',
            color: 'var(--text-primary)',
            lineHeight: '1.6',
            maxWidth: '780px',
            marginBottom: '20px'
          }}>
            {profile.bio || 'Proud member of the university community.'}
          </p>

          {/* Stats Bar */}
          <div style={{
            display: 'flex',
            gap: '24px',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '16px',
            color: 'var(--text-secondary)',
            fontSize: '13.5px'
          }}>
            <div>
              <strong style={{ color: 'var(--text-primary)', fontSize: '15px' }}>{profile.posts_count || 0}</strong> Posts
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)', fontSize: '15px' }}>{profile.connections_count || 0}</strong> Connections
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)', fontSize: '15px' }}>{profile.clubs_count || 0}</strong> Clubs
            </div>
          </div>
        </div>
      </div>

      {/* Profile Multi-Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '12px',
        marginBottom: '24px'
      }}>
        {[
          { id: 'about', label: 'About & Skills' },
          { id: 'posts', label: `Posts (${profile.posts?.length || 0})` },
          { id: 'clubs', label: `Clubs (${profile.clubs?.length || 0})` }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-full)',
              border: activeTab === tab.id ? '1px solid var(--accent)' : '1px solid var(--border-color)',
              backgroundColor: activeTab === tab.id ? 'var(--accent-light)' : 'var(--bg-card)',
              color: activeTab === tab.id ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? '700' : '500',
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === 'about' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {/* Skills & Tech Stack */}
          <div className="card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={18} color="var(--accent)" />
              <span>Skills & Competencies</span>
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {profile.skills && profile.skills.length > 0 ? (
                profile.skills.map((sk) => (
                  <span
                    key={sk}
                    style={{
                      fontSize: '12px',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {sk}
                  </span>
                ))
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No skills added yet.</p>
              )}
            </div>
          </div>

          {/* Interests & Passions */}
          <div className="card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={18} color="var(--accent)" />
              <span>Interests & Hobbies</span>
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {profile.interests && profile.interests.length > 0 ? (
                profile.interests.map((it) => (
                  <span
                    key={it}
                    className="badge badge-secondary"
                    style={{ fontSize: '12px', padding: '4px 12px' }}
                  >
                    {it}
                  </span>
                ))
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No interests specified.</p>
              )}
            </div>
          </div>
        </div>
      ) : activeTab === 'posts' ? (
        profile.posts && profile.posts.length > 0 ? (
          <div>
            {profile.posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No posts published yet"
            description="Share your first thought, achievement or campus photo!"
          />
        )
      ) : (
        /* Clubs tab */
        profile.clubs && profile.clubs.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {profile.clubs.map((c) => (
              <div key={c.id} className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={c.logo}
                  alt={c.name}
                  style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }}
                />
                <div>
                  <h4 style={{ fontSize: '14.5px', fontWeight: '700' }}>{c.name}</h4>
                  <span className="badge badge-accent" style={{ fontSize: '10px' }}>
                    {c.member_role || 'Member'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Layers}
            title="No clubs joined yet"
            description="Explore and join campus societies to collaborate with like-minded students."
          />
        )
      )}

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Student Profile">
        <form onSubmit={handleSaveProfile}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Bio / Headline</label>
            <textarea
              rows={3}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Department / Branch</label>
              <input
                type="text"
                value={editBranch}
                onChange={(e) => setEditBranch(e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Year</label>
              <input
                type="text"
                value={editYear}
                onChange={(e) => setEditYear(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="React, Python, Figma, PyTorch"
              value={editSkills}
              onChange={(e) => setEditSkills(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Interests (comma-separated)</label>
            <input
              type="text"
              placeholder="Hackathons, Web3, Chess, F1"
              value={editInterests}
              onChange={(e) => setEditInterests(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Profile Picture URL</label>
            <input
              type="url"
              value={editAvatar}
              onChange={(e) => setEditAvatar(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Cover Image URL</label>
            <input
              type="url"
              value={editCover}
              onChange={(e) => setEditCover(e.target.value)}
              className="form-input"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
            <button type="button" onClick={() => setIsEditOpen(false)} className="btn btn-ghost btn-sm">
              Cancel
            </button>
            <button type="submit" disabled={savingProfile} className="btn btn-primary btn-sm">
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
