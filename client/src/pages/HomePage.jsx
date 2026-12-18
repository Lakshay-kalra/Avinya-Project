import React, { useState, useEffect } from 'react';
import { PlusCircle, Filter, Sparkles, Image, Tag, MessageSquare } from 'lucide-react';
import HeroEventBanner from '../components/feed/HeroEventBanner';
import PostCard from '../components/feed/PostCard';
import CreatePostModal from '../components/feed/CreatePostModal';
import SkeletonLoader from '../components/common/SkeletonLoader';
import EmptyState from '../components/common/EmptyState';
import Avatar from '../components/common/Avatar';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function HomePage({ onSelectUser, onSelectEvent, activeCategory, setActiveCategory, showHero = true }) {
  const { user, openAuthModal } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'all');

  const categories = [
    { id: 'all', label: 'All Feed' },
    { id: 'Hackathons', label: 'Hackathons' },
    { id: 'Design', label: 'Design' },
    { id: 'AI & Research', label: 'AI & Research' },
    { id: 'Achievements', label: 'Achievements' },
    { id: 'Music', label: 'Music' },
    { id: 'Career Advice', label: 'Career' },
    { id: 'Engineering', label: 'Engineering' }
  ];

  useEffect(() => {
    if (activeCategory) {
      setSelectedCategory(activeCategory);
    }
  }, [activeCategory]);

  useEffect(() => {
    loadPosts();
  }, [selectedCategory]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await api.getPosts({ category: selectedCategory });
      if (res.success) {
        setPosts(res.data || []);
      }
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const handleDeletePost = (postId) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <div className="layout-content">
      {/* Featured Event Hero Banner (hidden when rendered full-width above the 2-column grid) */}
      {showHero && <HeroEventBanner onSelectEvent={onSelectEvent} />}

      {/* "What's happening on campus?" Create Post Bar */}
      <div
        className="card card-interactive animate-fade-in"
        style={{
          padding: '16px 20px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          cursor: 'pointer'
        }}
        onClick={() => {
          if (user) {
            setIsCreateOpen(true);
          } else {
            openAuthModal('login');
          }
        }}
      >
        <Avatar src={user?.avatar} name={user?.name || 'Guest'} size={44} isOnline={!!user} />

        <div style={{
          flex: 1,
          backgroundColor: 'var(--bg-input)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-full)',
          padding: '10px 18px',
          color: 'var(--text-muted)',
          fontSize: '14px'
        }}>
          {user ? `What's happening on campus, ${user.name.split(' ')[0]}?` : "What's happening on campus? Sign in to post..."}
        </div>

        <button className="btn btn-primary btn-sm" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <PlusCircle size={16} />
          <span>Post</span>
        </button>
      </div>

      {/* Category Tabs Filter Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '14px',
        marginBottom: '16px'
      }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border-color)',
                backgroundColor: isSelected ? 'var(--accent-light)' : 'var(--bg-card)',
                color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                fontWeight: isSelected ? '700' : '500',
                fontSize: '13px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Feed Stream */}
      {loading ? (
        <SkeletonLoader type="post" count={3} />
      ) : posts.length === 0 ? (
        <EmptyState
          title="No posts in this channel yet"
          description="Be the first student to publish an update, ask a question, or share an achievement!"
          actionText="Create Post"
          onAction={() => user ? setIsCreateOpen(true) : openAuthModal('login')}
        />
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDeletePost={handleDeletePost}
              onSelectUser={onSelectUser}
            />
          ))}
        </div>
      )}

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onPostCreated={handlePostCreated}
      />
    </div>
  );
}
