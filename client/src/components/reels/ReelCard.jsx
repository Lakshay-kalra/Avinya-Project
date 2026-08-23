import React, { useState, useRef } from 'react';
import { Heart, MessageCircle, Share2, Music, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function ReelCard({ reel, onSelectUser }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [likesCount, setLikesCount] = useState(reel.likes_count || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const handleLike = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikesCount(prev => nextLiked ? prev + 1 : Math.max(0, prev - 1));

    try {
      await api.likeReel(reel.id);
    } catch {}
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#reel-${reel.id}`);
    showToast('Reel link copied to clipboard!', 'success');
  };

  return (
    <div
      className="card animate-fade-in"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '380px',
        height: '620px',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        margin: '0 auto 28px auto',
        backgroundColor: '#000000',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border-color)'
      }}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={reel.video_url}
        poster={reel.thumbnail}
        loop
        autoPlay
        muted={isMuted}
        playsInline
        onClick={togglePlay}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          cursor: 'pointer'
        }}
      />

      {/* Top Controls: Sound & Play State */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        display: 'flex',
        gap: '8px',
        zIndex: 10
      }}>
        <button
          onClick={toggleMute}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            color: '#ffffff',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)'
          }}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      {/* Dark Gradient Overlay for Caption Area */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 40%, rgba(7,9,14,0.92) 100%)',
        pointerEvents: 'none'
      }} />

      {/* Right Side Action Bar */}
      <div style={{
        position: 'absolute',
        right: '16px',
        bottom: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '18px',
        zIndex: 10
      }}>
        {/* Like */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <button
            onClick={handleLike}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: isLiked ? 'var(--accent)' : '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'transform 0.2s ease'
            }}
          >
            <Heart size={22} fill={isLiked ? 'var(--accent)' : 'none'} />
          </button>
          <span style={{ fontSize: '11.5px', color: '#ffffff', fontWeight: '700' }}>{likesCount}</span>
        </div>

        {/* Comment */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <button
            onClick={() => showToast('Comments for this reel are enabled!', 'info')}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)'
            }}
          >
            <MessageCircle size={22} />
          </button>
          <span style={{ fontSize: '11.5px', color: '#ffffff', fontWeight: '700' }}>{reel.comments_count || 12}</span>
        </div>

        {/* Share */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <button
            onClick={handleShare}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)'
            }}
          >
            <Share2 size={20} />
          </button>
          <span style={{ fontSize: '11.5px', color: '#ffffff', fontWeight: '700' }}>Share</span>
        </div>
      </div>

      {/* Bottom Info: Creator & Caption */}
      <div style={{
        position: 'absolute',
        bottom: '18px',
        left: '18px',
        right: '76px',
        zIndex: 10
      }}>
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', cursor: 'pointer' }}
          onClick={() => onSelectUser && onSelectUser(reel.user_id)}
        >
          <Avatar src={reel.creator_avatar} name={reel.creator_name} size={36} />
          <div>
            <h4 style={{ fontSize: '14.5px', fontWeight: '800', color: '#ffffff' }}>{reel.creator_name}</h4>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>{reel.creator_branch}</span>
          </div>
        </div>

        <p style={{
          fontSize: '13.5px',
          color: 'rgba(255,255,255,0.92)',
          lineHeight: '1.4',
          marginBottom: '10px'
        }}>
          {reel.caption}
        </p>

        {/* Song Ticker */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.15)',
          fontSize: '11.5px',
          color: '#ffffff'
        }}>
          <Music size={12} color="var(--accent)" />
          <span>{reel.song_title || 'Original Campus Audio'}</span>
        </div>
      </div>
    </div>
  );
}
