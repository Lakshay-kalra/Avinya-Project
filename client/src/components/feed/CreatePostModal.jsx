import React, { useState } from 'react';
import { Image, Tag, Sparkles, X, Loader2 } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function CreatePostModal({ isOpen, onClose, onPostCreated }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('General');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(['CampusLife']);
  const [showImageInput, setShowImageInput] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'General',
    'Hackathons',
    'Design',
    'AI & Research',
    'Achievements',
    'Music & Arts',
    'Career Advice',
    'Engineering',
    'Sports & Fitness'
  ];

  const handleAddTag = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = tagInput.trim().replace(/^#/, '');
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      showToast('Please enter what’s on your mind.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.createPost({
        content: content.trim(),
        image_url: imageUrl.trim() || null,
        category,
        tags
      });

      if (res.success) {
        showToast('Post published to campus feed!', 'success');
        setContent('');
        setImageUrl('');
        setTags(['CampusLife']);
        setShowImageInput(false);
        onPostCreated(res.data);
        onClose();
      }
    } catch (err) {
      showToast(err.message || 'Failed to publish post', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Campus Post">
      <form onSubmit={handleSubmit}>
        {/* User Info Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Avatar src={user.avatar} name={user.name} size={44} />
          <div>
            <h4 style={{ fontSize: '14.5px', fontWeight: '700', color: 'var(--text-primary)' }}>{user.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.branch}</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  background: 'var(--bg-input)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  padding: '2px 8px',
                  fontSize: '11px',
                  fontWeight: '600',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Text Input Area */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening on campus? Share projects, announcements, hackathon teams, questions..."
            maxLength={1000}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '15px',
              lineHeight: '1.6',
              outline: 'none',
              resize: 'none'
            }}
          />
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            fontSize: '11px',
            color: content.length > 900 ? 'var(--accent)' : 'var(--text-muted)'
          }}>
            {content.length}/1000
          </div>
        </div>

        {/* Image URL Input Drawer */}
        {showImageInput && (
          <div className="card animate-fade-in" style={{ padding: '12px', marginBottom: '16px', background: 'var(--bg-input)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Image size={15} color="var(--accent)" />
              <span style={{ fontSize: '12px', fontWeight: '600' }}>Add Image URL</span>
            </div>
            <input
              type="url"
              placeholder="Paste image link (e.g. Unsplash, imgur, or hosted link)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="form-input"
              style={{ fontSize: '13px', padding: '8px 12px', marginBottom: '8px' }}
            />
            {imageUrl && (
              <div style={{ position: 'relative', marginTop: '6px', borderRadius: '8px', overflow: 'hidden' }}>
                <img
                  src={imageUrl}
                  alt="Preview"
                  style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    border: 'none',
                    borderRadius: '50%',
                    color: '#ffffff',
                    padding: '4px',
                    cursor: 'pointer'
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tag Input */}
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
            {tags.map((t) => (
              <span
                key={t}
                className="badge badge-secondary"
                style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                #{t}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(t)}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex' }}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
          <input
            type="text"
            placeholder="Add tag and press Enter (e.g. HackCampus, AI, Robotics)"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            style={{
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              padding: '4px 0',
              width: '100%',
              outline: 'none'
            }}
          />
        </div>

        {/* Actions Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setShowImageInput(!showImageInput)}
              className="btn btn-ghost btn-sm"
              style={{ color: showImageInput ? 'var(--accent)' : 'var(--text-secondary)' }}
            >
              <Image size={17} />
              <span>{showImageInput ? 'Hide Image' : 'Add Image'}</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !content.trim()}
              className="btn btn-primary btn-sm"
              style={{ minWidth: '100px' }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Posting...</span>
                </>
              ) : (
                <span>Publish Post</span>
              )}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
