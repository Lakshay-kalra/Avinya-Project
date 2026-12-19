import React, { useEffect, useState } from 'react';
import {
  BookOpen, FolderKanban, GraduationCap, MessageSquare, Search,
  Star, Bookmark, Flag, ThumbsUp, Send, Plus, ExternalLink, Check, ArrowLeft, Layers
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Avatar from '../components/common/Avatar';
import Modal from '../components/common/Modal';

const TABS = [
  { id: 'subjects', label: 'Subject Library', icon: BookOpen },
  { id: 'resources', label: 'Resource Hub', icon: FolderKanban },
  { id: 'seniors', label: 'Senior Guidance', icon: GraduationCap },
  { id: 'community', label: 'Academic Community', icon: MessageSquare },
  { id: 'discover', label: 'Discovery', icon: Search },
];

const RESOURCE_TYPES = [
  { value: 'youtube_playlist', label: 'YouTube Playlist' },
  { value: 'youtube_channel', label: 'YouTube Channel' },
  { value: 'pdf_notes', label: 'PDF Notes' },
  { value: 'pyq', label: 'Previous-Year Papers (PYQ)' },
  { value: 'website', label: 'Educational Website' },
  { value: 'tool', label: 'Online Tool' },
  { value: 'study_material', label: 'Study Material' },
  { value: 'book', label: 'Book Recommendation' },
];

export default function KnowledgePage({ onSelectUser, onMessageUser }) {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('subjects');
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [resources, setResources] = useState([]);
  const [seniors, setSeniors] = useState([]);
  const [discussions, setDiscussions] = useState([]);
  const [discovery, setDiscovery] = useState(null);

  const [branchFilter, setBranchFilter] = useState('all');
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [resourceTypeFilter, setResourceTypeFilter] = useState('all');
  const [seniorOnly, setSeniorOnly] = useState(false);
  const [discSort, setDiscSort] = useState('latest');
  const [searchTerm, setSearchTerm] = useState('');

  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  const [resForm, setResForm] = useState({ subject_id: '', title: '', resource_type: 'pdf_notes', topic: '', description: '', url: '', file_name: '', file_data: '', file_size: 0 });

  const [reviewModal, setReviewModal] = useState(null);
  const [reviewsList, setReviewsList] = useState([]);
  const [reviewInput, setReviewInput] = useState({ rating: 5, review_text: '' });

  const [isAddDiscOpen, setIsAddDiscOpen] = useState(false);
  const [discForm, setDiscForm] = useState({ title: '', body: '', subject_id: '', topic: '', branch: '', semester: '', attachment_url: '' });
  const [activeDiscComments, setActiveDiscComments] = useState({});
  const [commentDrafts, setCommentDrafts] = useState({});
  const [replyTarget, setReplyTarget] = useState({});

  const [guidanceModal, setGuidanceModal] = useState(null);
  const [guidanceForm, setGuidanceForm] = useState({ topic: '', message: '' });

  useEffect(() => {
    api.getSubjects({ branch: branchFilter, semester: semesterFilter, search: tab === 'subjects' ? searchTerm : '' })
      .then((r) => r.success && setSubjects(r.data || []))
      .catch(() => {});
  }, [branchFilter, semesterFilter, searchTerm, tab]);

  useEffect(() => {
    if (tab === 'resources') {
      api.getResources({ type: resourceTypeFilter, search: searchTerm })
        .then((r) => r.success && setResources(r.data || []))
        .catch(() => {});
    } else if (tab === 'seniors') {
      api.getSeniors({ branch: branchFilter, search: searchTerm })
        .then((r) => r.success && setSeniors(r.data || []))
        .catch(() => {});
    } else if (tab === 'community') {
      api.getDiscussions({ branch: branchFilter, semester: semesterFilter, senior_only: seniorOnly, sort: discSort, search: searchTerm })
        .then((r) => r.success && setDiscussions(r.data || []))
        .catch(() => {});
    } else if (tab === 'discover') {
      api.discoverAcademic({ q: searchTerm, branch: branchFilter, semester: semesterFilter })
        .then((r) => r.success && setDiscovery(r.data))
        .catch(() => {});
    }
  }, [tab, branchFilter, semesterFilter, resourceTypeFilter, seniorOnly, discSort, searchTerm]);

  const requireAuth = () => {
    if (!user) {
      openAuthModal('login');
      return false;
    }
    return true;
  };

  const openSubject = async (id) => {
    const res = await api.getSubjectById(id);
    if (res.success) setSelectedSubject(res.data);
  };

  const handleFollowSubject = async (id) => {
    if (!requireAuth()) return;
    const res = await api.toggleFollowSubject(id);
    if (res.success) {
      setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, is_followed: res.data.is_followed } : s)));
      if (selectedSubject?.id === id) setSelectedSubject((prev) => ({ ...prev, is_followed: res.data.is_followed }));
      showToast(res.data.is_followed ? 'Following subject updates' : 'Unfollowed subject', 'success');
    }
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return showToast('File must be under 5 MB', 'error');
    const reader = new FileReader();
    reader.onload = () => setResForm((p) => ({ ...p, file_name: file.name, file_data: reader.result, file_size: file.size }));
    reader.readAsDataURL(file);
  };

  const handleCreateResource = async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    try {
      const res = await api.createResource(resForm);
      if (res.success) {
        setResources((prev) => [res.data, ...prev]);
        setIsAddResourceOpen(false);
        setResForm({ subject_id: '', title: '', resource_type: 'pdf_notes', topic: '', description: '', url: '', file_name: '', file_data: '', file_size: 0 });
        showToast('Resource published!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openReviewModal = async (resource) => {
    setReviewModal(resource);
    const res = await api.getResourceReviews(resource.id);
    if (res.success) setReviewsList(res.data || []);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    try {
      const res = await api.reviewResource(reviewModal.id, reviewInput);
      if (res.success) {
        setResources((prev) => prev.map((r) => (r.id === reviewModal.id ? { ...r, ...res.data } : r)));
        const updatedReviews = await api.getResourceReviews(reviewModal.id);
        if (updatedReviews.success) setReviewsList(updatedReviews.data || []);
        setReviewInput({ rating: 5, review_text: '' });
        showToast('Review submitted!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleBookmarkResource = async (id) => {
    if (!requireAuth()) return;
    const res = await api.toggleResourceBookmark(id);
    if (res.success) {
      setResources((prev) => prev.map((r) => (r.id === id ? { ...r, is_bookmarked: res.data.is_bookmarked } : r)));
      showToast(res.data.is_bookmarked ? 'Resource saved' : 'Removed from Saved', 'success');
    }
  };

  const handleReport = async (target_type, target_id) => {
    if (!requireAuth()) return;
    const reason = window.prompt('Why are you reporting this item?');
    if (!reason?.trim()) return;
    try {
      await api.reportContent({ target_type, target_id, reason });
      showToast('Report submitted for review', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateDiscussion = async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    try {
      const res = await api.createDiscussion(discForm);
      if (res.success) {
        setDiscussions((prev) => [res.data, ...prev]);
        setIsAddDiscOpen(false);
        setDiscForm({ title: '', body: '', subject_id: '', topic: '', branch: '', semester: '', attachment_url: '' });
        showToast('Discussion posted!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpvote = async (id) => {
    if (!requireAuth()) return;
    const res = await api.toggleDiscussionUpvote(id);
    if (res.success) {
      setDiscussions((prev) => prev.map((d) => (d.id === id ? { ...d, ...res.data } : d)));
    }
  };

  const handleBookmarkDisc = async (id) => {
    if (!requireAuth()) return;
    const res = await api.toggleDiscussionBookmark(id);
    if (res.success) {
      setDiscussions((prev) => prev.map((d) => (d.id === id ? { ...d, is_bookmarked: res.data.is_bookmarked } : d)));
      showToast(res.data.is_bookmarked ? 'Discussion saved' : 'Removed from Saved', 'success');
    }
  };

  const toggleComments = async (id) => {
    if (activeDiscComments[id]) {
      setActiveDiscComments((prev) => ({ ...prev, [id]: null }));
      return;
    }
    const res = await api.getDiscussionComments(id);
    if (res.success) setActiveDiscComments((prev) => ({ ...prev, [id]: res.data || [] }));
  };

  const handleAddComment = async (discId) => {
    if (!requireAuth()) return;
    const content = (commentDrafts[discId] || '').trim();
    if (!content) return;
    const res = await api.addDiscussionComment(discId, { content, parent_id: replyTarget[discId] || null });
    if (res.success) {
      setActiveDiscComments((prev) => ({ ...prev, [discId]: [...(prev[discId] || []), res.data] }));
      setDiscussions((prev) => prev.map((d) => (d.id === discId ? { ...d, comments_count: (d.comments_count || 0) + 1 } : d)));
      setCommentDrafts((prev) => ({ ...prev, [discId]: '' }));
      setReplyTarget((prev) => ({ ...prev, [discId]: null }));
    }
  };

  const handleSendGuidance = async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    try {
      await api.createGuidanceRequest({ senior_id: guidanceModal.id, topic: guidanceForm.topic || 'Academic Guidance', message: guidanceForm.message });
      showToast('Guidance request sent via Direct Messages!', 'success');
      setGuidanceModal(null);
      setGuidanceForm({ topic: '', message: '' });
      if (onMessageUser) onMessageUser(guidanceModal.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Knowledge Header & Sub-Navigation */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-primary)' }}>AVINIQ Knowledge</h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Curriculum-aware subjects, peer-verified study materials, senior mentorship, and academic discussions.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-outline btn-sm" onClick={() => { if (requireAuth()) setIsAddResourceOpen(true); }}>
              <Plus size={15} /> Add Resource
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => { if (requireAuth()) setIsAddDiscOpen(true); }}>
              <Plus size={15} /> Start Discussion
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => { setTab(id); setSelectedSubject(null); }}
                className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Shared Search & Academic Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search subjects, topics (e.g. Normalization), resources, or seniors..."
            style={{ flex: '1 1 260px', padding: '9px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '13px' }}
          />
          <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)} style={{ padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '13px' }}>
            <option value="all">All Branches</option>
            <option value="Computer Science">Computer Science & Engineering</option>
            <option value="Artificial Intelligence">AI & Machine Learning</option>
            <option value="Electronics">Electronics & Communication</option>
          </select>
          <select value={semesterFilter} onChange={(e) => setSemesterFilter(e.target.value)} style={{ padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '13px' }}>
            <option value="all">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={`Semester ${n}`}>Semester {n}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 1. SUBJECT LIBRARY */}
      {tab === 'subjects' && !selectedSubject && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {subjects.map((sub) => (
            <div key={sub.id} className="card card-interactive" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', cursor: 'pointer' }} onClick={() => openSubject(sub.id)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-accent">{sub.code}</span>
                <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{sub.semester}</span>
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)' }}>{sub.name}</h3>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{sub.description}</p>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '12px', marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                <span>{sub.units_count} Units</span>
                <span>{sub.resources_count} Resources</span>
                <span>{sub.discussions_count} Discussions</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBJECT DETAIL VIEW */}
      {tab === 'subjects' && selectedSubject && (
        <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <button className="btn btn-outline btn-sm" onClick={() => setSelectedSubject(null)}>
              <ArrowLeft size={15} /> All Subjects
            </button>
            <button className={`btn btn-sm ${selectedSubject.is_followed ? 'btn-secondary' : 'btn-primary'}`} onClick={() => handleFollowSubject(selectedSubject.id)}>
              {selectedSubject.is_followed ? <><Check size={14} /> Following</> : 'Follow Subject'}
            </button>
          </div>

          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <span className="badge badge-accent">{selectedSubject.code}</span>
              <span className="badge badge-secondary">{selectedSubject.branch}</span>
              <span className="badge badge-secondary">{selectedSubject.semester}</span>
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>{selectedSubject.name}</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '6px' }}>{selectedSubject.description}</p>
            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '8px' }}><strong>Official Syllabus:</strong> {selectedSubject.syllabus}</p>
            {selectedSubject.prerequisites?.length > 0 && (
              <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}><strong>Prerequisites:</strong> {selectedSubject.prerequisites.join(', ')}</p>
            )}
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Units & Topics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
              {selectedSubject.units?.map((u) => (
                <div key={u.id} style={{ padding: '14px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background-secondary)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary)' }}>UNIT {u.unit_number}</div>
                  <div style={{ fontSize: '14px', fontWeight: '700', margin: '4px 0 8px' }}>{u.title}</div>
                  <ul style={{ paddingLeft: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {u.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Recommended Resources & Materials ({selectedSubject.resources?.length || 0})</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {selectedSubject.resources?.map((r) => (
                <div key={r.id} style={{ padding: '14px', borderRadius: '10px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span className="badge badge-secondary">{r.resource_type.replace('_', ' ')}</span>
                    {r.is_senior_recommended === 1 && <span className="badge badge-accent">Senior Tip</span>}
                  </div>
                  <h4 style={{ fontSize: '14px', fontWeight: '700' }}>{r.title}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '6px 0' }}>{r.description}</p>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noreferrer" style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      Open Resource <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. RESOURCE HUB */}
      {tab === 'resources' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className={`btn btn-sm ${resourceTypeFilter === 'all' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setResourceTypeFilter('all')}>All Types</button>
            {RESOURCE_TYPES.map((t) => (
              <button key={t.value} className={`btn btn-sm ${resourceTypeFilter === t.value ? 'btn-primary' : 'btn-outline'}`} onClick={() => setResourceTypeFilter(t.value)}>
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '16px' }}>
            {resources.map((r) => (
              <div key={r.id} className="card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-accent">{r.resource_type.replace('_', ' ')}</span>
                  <span style={{ fontSize: '12px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={13} color="var(--primary)" fill="var(--primary)" /> {r.rating_avg || 0} ({r.rating_count || 0})
                  </span>
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: '700' }}>{r.title}</h3>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  {r.subject_code} Â· {r.subject_name} {r.topic ? `Â· ${r.topic}` : ''}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.45' }}>{r.description}</p>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Shared by {r.contributor_name}</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                      Open <ExternalLink size={13} />
                    </a>
                  )}
                  <button className="btn btn-outline btn-sm" onClick={() => openReviewModal(r)}>Rate & Review</button>
                  <button className="btn btn-outline btn-sm" onClick={() => handleBookmarkResource(r.id)} aria-label="Save resource">
                    <Bookmark size={13} fill={r.is_bookmarked ? 'currentColor' : 'none'} />
                  </button>
                  <button className="btn btn-outline btn-sm" onClick={() => handleReport('resource', r.id)} aria-label="Report resource">
                    <Flag size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. SENIOR GUIDANCE */}
      {tab === 'seniors' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {seniors.map((s) => (
            <div key={s.id} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Avatar src={s.avatar} name={s.name} size={48} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '15px', cursor: 'pointer' }} onClick={() => onSelectUser?.(s.id)}>{s.name}</strong>
                    <span className="badge badge-accent" style={{ fontSize: '10px' }}>Senior</span>
                    {s.is_verified_student && <span className="badge badge-secondary" style={{ fontSize: '10px' }}>Verified</span>}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{s.branch} Â· {s.semester || s.year}</div>
                </div>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.45' }}>{s.bio}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(s.expertise_subjects?.length ? s.expertise_subjects : s.skills).slice(0, 4).map((tag) => (
                  <span key={tag} className="badge badge-secondary" style={{ fontSize: '11px' }}>{tag}</span>
                ))}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                {s.resources_count} Resources Â· {s.discussions_count} Discussions
              </div>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 'auto' }} onClick={() => { if (requireAuth()) setGuidanceModal(s); }}>
                <Send size={13} /> Request Guidance
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 4. ACADEMIC COMMUNITY */}
      {tab === 'community' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button className={`btn btn-sm ${discSort === 'latest' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setDiscSort('latest')}>Latest</button>
            <button className={`btn btn-sm ${discSort === 'helpful' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setDiscSort('helpful')}>Most Helpful</button>
            <button className={`btn btn-sm ${seniorOnly ? 'btn-primary' : 'btn-outline'}`} onClick={() => setSeniorOnly((v) => !v)}>Senior Recommendations</button>
          </div>

          {discussions.map((d) => (
            <div key={d.id} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <Avatar src={d.author_avatar} name={d.author_name} size={30} />
                  <strong style={{ fontSize: '13px' }}>{d.author_name}</strong>
                  {d.subject_name && <span className="badge badge-secondary">{d.subject_name}</span>}
                  {d.topic && <span className="badge badge-secondary">{d.topic}</span>}
                  {d.is_senior_recommended === 1 && <span className="badge badge-accent">Senior Tip</span>}
                </div>
                <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{d.semester}</span>
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '700' }}>{d.title}</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.55' }}>{d.body}</p>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                <button className={`btn btn-sm ${d.is_upvoted ? 'btn-primary' : 'btn-outline'}`} onClick={() => handleUpvote(d.id)}>
                  <ThumbsUp size={13} /> {d.upvotes_count || 0}
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => toggleComments(d.id)}>
                  <MessageSquare size={13} /> {d.comments_count || 0} Replies
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => handleBookmarkDisc(d.id)}>
                  <Bookmark size={13} fill={d.is_bookmarked ? 'currentColor' : 'none'} /> Save
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => handleReport('discussion', d.id)}>
                  <Flag size={13} /> Report
                </button>
              </div>

              {activeDiscComments[d.id] && (
                <div style={{ marginTop: '10px', padding: '12px', borderRadius: '10px', background: 'var(--background-secondary)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeDiscComments[d.id].map((c) => (
                    <div key={c.id} style={{ paddingLeft: c.parent_id ? '20px' : '0', borderLeft: c.parent_id ? '2px solid var(--primary)' : 'none' }}>
                      <div style={{ fontSize: '12px', fontWeight: '700' }}>{c.author_name}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{c.content}</div>
                      <button style={{ background: 'none', border: 0, color: 'var(--primary)', fontSize: '11px', cursor: 'pointer', padding: 0 }} onClick={() => setReplyTarget((p) => ({ ...p, [d.id]: c.id }))}>
                        Reply
                      </button>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      value={commentDrafts[d.id] || ''}
                      onChange={(e) => setCommentDrafts((p) => ({ ...p, [d.id]: e.target.value }))}
                      placeholder={replyTarget[d.id] ? 'Write a threaded reply...' : 'Add a reply...'}
                      style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '13px' }}
                    />
                    <button className="btn btn-primary btn-sm" onClick={() => handleAddComment(d.id)}>Send</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 5. ACADEMIC DISCOVERY */}
      {tab === 'discover' && discovery && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Matching Subjects ({discovery.subjects?.length || 0})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {discovery.subjects?.map((s) => (
                <button key={s.id} className="btn btn-outline btn-sm" onClick={() => { setTab('subjects'); openSubject(s.id); }}>
                  <Layers size={13} /> {s.code}: {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Matching & Trending Resources ({discovery.resources?.length || 0})</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
              {(discovery.resources?.length ? discovery.resources : discovery.trending_resources)?.map((r) => (
                <div key={r.id} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <span className="badge badge-accent" style={{ fontSize: '10px' }}>{r.subject_name}</span>
                  <div style={{ fontWeight: '700', fontSize: '14px', marginTop: '6px' }}>{r.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>{r.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Related Discussions ({discovery.discussions?.length || 0})</h3>
            {discovery.discussions?.map((d) => (
              <div key={d.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontWeight: '700', fontSize: '14px' }}>{d.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{d.body}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODALS */}
      <Modal isOpen={isAddResourceOpen} onClose={() => setIsAddResourceOpen(false)} title="Add Academic Resource" maxWidth="520px">
        <form onSubmit={handleCreateResource} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <select required value={resForm.subject_id} onChange={(e) => setResForm((p) => ({ ...p, subject_id: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <option value="">Select Subject...</option>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.code} â€” {s.name}</option>)}
          </select>
          <select value={resForm.resource_type} onChange={(e) => setResForm((p) => ({ ...p, resource_type: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            {RESOURCE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <input required placeholder="Resource Title" value={resForm.title} onChange={(e) => setResForm((p) => ({ ...p, title: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <input placeholder="Unit / Topic (e.g. Normalization)" value={resForm.topic} onChange={(e) => setResForm((p) => ({ ...p, topic: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <textarea required rows={3} placeholder="Brief description..." value={resForm.description} onChange={(e) => setResForm((p) => ({ ...p, description: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <input placeholder="External Link (https://...)" value={resForm.url} onChange={(e) => setResForm((p) => ({ ...p, url: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <input type="file" accept=".pdf,.txt,.md,.png,.jpg,.jpeg" onChange={handleFilePick} />
          <button type="submit" className="btn btn-primary">Publish Resource</button>
        </form>
      </Modal>

      <Modal isOpen={!!reviewModal} onClose={() => setReviewModal(null)} title={`Reviews â€” ${reviewModal?.title || ''}`} maxWidth="520px">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <select value={reviewInput.rating} onChange={(e) => setReviewInput((p) => ({ ...p, rating: Number(e.target.value) }))} style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
            </select>
            <textarea rows={2} placeholder="Write a helpful review..." value={reviewInput.review_text} onChange={(e) => setReviewInput((p) => ({ ...p, review_text: e.target.value }))} style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            <button type="submit" className="btn btn-primary btn-sm">Submit Review</button>
          </form>
          {reviewsList.map((rev) => (
            <div key={rev.id} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <strong>{rev.reviewer_name}</strong> Â· {rev.rating}/5
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>{rev.review_text}</p>
            </div>
          ))}
        </div>
      </Modal>

      <Modal isOpen={isAddDiscOpen} onClose={() => setIsAddDiscOpen(false)} title="Start Academic Discussion" maxWidth="520px">
        <form onSubmit={handleCreateDiscussion} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input required placeholder="Discussion Title" value={discForm.title} onChange={(e) => setDiscForm((p) => ({ ...p, title: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <select value={discForm.subject_id} onChange={(e) => setDiscForm((p) => ({ ...p, subject_id: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <option value="">General / No Specific Subject</option>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.code} â€” {s.name}</option>)}
          </select>
          <input placeholder="Topic (e.g. Normalization, SQL Joins)" value={discForm.topic} onChange={(e) => setDiscForm((p) => ({ ...p, topic: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <textarea required rows={4} placeholder="Share study tips, questions, or exam strategies..." value={discForm.body} onChange={(e) => setDiscForm((p) => ({ ...p, body: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <input placeholder="Optional Attachment Link (https://...)" value={discForm.attachment_url} onChange={(e) => setDiscForm((p) => ({ ...p, attachment_url: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <button type="submit" className="btn btn-primary">Post Discussion</button>
        </form>
      </Modal>

      <Modal isOpen={!!guidanceModal} onClose={() => setGuidanceModal(null)} title={`Request Guidance from ${guidanceModal?.name || ''}`} maxWidth="460px">
        <form onSubmit={handleSendGuidance} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input placeholder="Subject / Topic (e.g. DBMS Prep, Electives)" value={guidanceForm.topic} onChange={(e) => setGuidanceForm((p) => ({ ...p, topic: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <textarea required rows={3} placeholder="Write your message (this opens in Direct Messages)..." value={guidanceForm.message} onChange={(e) => setGuidanceForm((p) => ({ ...p, message: e.target.value }))} style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          <button type="submit" className="btn btn-primary">Send via Direct Messages</button>
        </form>
      </Modal>
    </div>
  );
}

