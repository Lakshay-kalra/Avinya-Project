import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal, 
  Trash2, 
  Send, 
  Clock, 
  Check, 
  Flag 
} from 'lucide-react';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function PostCard({ post, onDeletePost, onSelectUser }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [isLiked, setIsLiked] = useState(post.is_liked);
  const [likesCount, setLikesCount] = useState(post.likes_count || 0);
  const [isSaved, setIsSaved] = useState(post.is_saved);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsCount, setCommentsCount] = useState(post.comments_count || 0);
  const [commentText, setCommentText] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [likeAnimating, setLikeAnimating] = useState(false);

  const handleLike = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    // Optimistic update
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikesCount(prev => nextLiked ? prev + 1 : Math.max(0, prev - 1));
    if (nextLiked) setLikeAnimating(true);

    try {
      const res = await api.toggleLike(post.id);
      if (res.success) {
        setIsLiked(res.data.is_liked);
        setLikesCount(res.data.likes_count);
      }
    } catch {
      // Revert on error
      setIsLiked(!nextLiked);
      setLikesCount(prev => !nextLiked ? prev + 1 : Math.max(0, prev - 1));
    } finally {
      setTimeout(() => setLikeAnimating(false), 400);
    }
  };

  const handleSave = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    const nextSaved = !isSaved;
    setIsSaved(nextSaved);
    try {
      const res = await api.toggleSave(post.id);
      showToast(res.message, 'success');
    } catch (err) {
      setIsSaved(!nextSaved);
      showToast('Failed to update bookmark', 'error');
    }
  };

  const handleToggleComments = async () => {
    const nextState = !showComments;
    setShowComments(nextState);

    if (nextState && comments.length === 0) {
      setLoadingComments(true);
      try {
        const res = await api.getComments(post.id);
        if (res.success) setComments(res.data || []);
      } catch {
        showToast('Failed to load comments', 'error');
      } finally {
        setLoadingComments(false);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await api.addComment(post.id, commentText.trim());
      if (res.success) {
        setComments(prev => [...prev, res.data]);
        setCommentsCount(prev => prev + 1);
        setCommentText('');
        showToast('Comment posted', 'success');
      }
    } catch (err) {
      showToast(err.message || 'Failed to post comment', 'error');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#post-${post.id}`);
    showToast('Post link copied to clipboard!', 'success');
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        const res = await api.deletePost(post.id);
        if (res.success) {
          showToast('Post deleted', 'info');
          if (onDeletePost) onDeletePost(post.id);
        }
      } catch (err) {
        showToast(err.message || 'Failed to delete post', 'error');
      }
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? 'Just now' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <article
      className="card animate-fade-in"
      style={{
        padding: '22px',
        marginBottom: '20px',
        position: 'relative'
      }}
    >
      {/* Header: Author Info & Options Menu */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '14px'
      }}>
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          onClick={() => onSelectUser && onSelectUser(post.user_id)}
        >
          <Avatar src={post.author_avatar} name={post.author_name} size={46} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h4 style={{ fontSize: '14.5px', fontWeight: '700', color: 'var(--text-primary)' }}>
                {post.author_name}
              </h4>
              {post.category && (
                <span className="badge badge-accent" style={{ fontSize: '10px' }}>
                  {post.category}
                </span>
              )}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {post.author_branch} • {post.author_year}
            </p>
          </div>
        </div>

        {/* Timestamp & More Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
            {formatDate(post.created_at)}
          </span>

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="btn-ghost btn-icon-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            <MoreHorizontal size={17} />
          </button>

          {showMenu && (
            <div
              className="card animate-scale-in"
              style={{
                position: 'absolute',
                top: '32px',
                right: '0',
                width: '150px',
                padding: '6px',
                zIndex: 100,
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              {post.is_owner ? (
                <button
                  onClick={() => { setShowMenu(false); handleDelete(); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: '#f87171',
                    border: 'none',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <Trash2 size={14} />
                  <span>Delete Post</span>
                </button>
              ) : (
                <button
                  onClick={() => { setShowMenu(false); showToast('Post reported for campus review.', 'info'); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    border: 'none',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  className="btn-ghost"
                >
                  <Flag size={14} />
                  <span>Report Post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Post Text Content */}
      <p style={{
        fontSize: '14.5px',
        color: 'var(--text-primary)',
        lineHeight: '1.65',
        marginBottom: '14px',
        whiteSpace: 'pre-line'
      }}>
        {post.content}
      </p>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
          {post.tags.map((t) => (
            <span key={t} style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: '600' }}>
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* Post Image Media */}
      {post.image_url && (
        <div style={{
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          marginBottom: '16px',
          border: '1px solid var(--border-color)',
          maxHeight: '480px'
        }}>
          <img
            src={post.image_url}
            alt="Post media"
            style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', display: 'block' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      )}

      {/* Stats Counter & Actions Row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '12px',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-secondary)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Like Button */}
          <button
            onClick={handleLike}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: isLiked ? 'var(--accent)' : 'inherit',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: isLiked ? '700' : '500',
              padding: '6px 8px',
              borderRadius: 'var(--radius-sm)',
              transition: 'all 0.2s ease'
            }}
            className="btn-ghost"
          >
            <Heart
              size={18}
              fill={isLiked ? 'var(--accent)' : 'none'}
              color={isLiked ? 'var(--accent)' : 'currentColor'}
              className={likeAnimating ? 'animate-scale-in' : ''}
            />
            <span>{likesCount}</span>
          </button>

          {/* Comments Button */}
          <button
            onClick={handleToggleComments}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: showComments ? 'var(--accent)' : 'inherit',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: showComments ? '700' : '500',
              padding: '6px 8px',
              borderRadius: 'var(--radius-sm)'
            }}
            className="btn-ghost"
          >
            <MessageCircle size={18} />
            <span>{commentsCount}</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: '13px',
              padding: '6px 8px',
              borderRadius: 'var(--radius-sm)'
            }}
            className="btn-ghost"
            title="Share post link"
          >
            <Share2 size={17} />
            <span>Share</span>
          </button>
        </div>

        {/* Bookmark / Save */}
        <button
          onClick={handleSave}
          style={{
            background: 'none',
            border: 'none',
            color: isSaved ? 'var(--accent)' : 'inherit',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: 'var(--radius-sm)'
          }}
          className="btn-ghost"
          title={isSaved ? 'Saved to bookmarks' : 'Save post'}
        >
          <Bookmark size={18} fill={isSaved ? 'var(--accent)' : 'none'} />
        </button>
      </div>

      {/* Collapsible Comments Section */}
      {showComments && (
        <div className="animate-fade-in" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed var(--border-color)' }}>
          {/* Add Comment Input */}
          <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
            <Avatar src={user?.avatar} name={user?.name} size={34} />
            <div style={{ flex: 1, position: 'relative' }}>
              <input
                type="text"
                placeholder={user ? 'Write a friendly comment...' : 'Sign in to comment'}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={!user}
                style={{
                  width: '100%',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  padding: '8px 40px 8px 14px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                disabled={!commentText.trim() || submittingComment}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: commentText.trim() ? 'var(--accent)' : 'var(--text-muted)',
                  cursor: commentText.trim() ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px'
                }}
              >
                <Send size={15} />
              </button>
            </div>
          </form>

          {/* Comments List */}
          {loadingComments ? (
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', padding: '12px 0' }}>Loading comments...</p>
          ) : comments.length === 0 ? (
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', padding: '8px 0' }}>No comments yet. Be the first to start the conversation!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {comments.map((cm) => (
                <div key={cm.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Avatar src={cm.author_avatar} name={cm.author_name} size={30} />
                  <div style={{
                    background: 'var(--bg-input)',
                    padding: '8px 14px',
                    borderRadius: '14px',
                    flex: 1
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-primary)' }}>
                        {cm.author_name}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                        {formatDate(cm.created_at)}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                      {cm.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
