import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BookOpen, Youtube, FileText, Users, Calendar, MapPin, Newspaper, Layers } from 'lucide-react';
import { api } from '../../services/api';
import './LandingSections.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SAMPLE_PROFILES = [
  { name: 'Riya Sharma', meta: 'CSE · Semester 6 · Senior', bio: 'Systems & DBMS mentor helping juniors with SQL & normalization.', tags: ['DBMS', 'Node.js', 'Senior'] },
  { name: 'Arjun Verma', meta: 'AI & ML · Semester 4', bio: 'Building study groups for machine learning and linear algebra.', tags: ['PyTorch', 'Python', 'Peer'] },
  { name: 'Kabir Mehta', meta: 'ECE · Semester 7 · Senior', bio: 'Sharing embedded labs, elective picks, and interview prep.', tags: ['VLSI', 'Embedded', 'Senior'] },
  { name: 'Neha Nair', meta: 'Design · Semester 5', bio: 'Collaborating with student developers on campus product tools.', tags: ['UI/UX', 'Figma', 'Product'] },
];

const TEAM_ROLES = [
  { role: 'Frontend Developer', name: 'Aarav K.', skills: ['React', 'CSS', 'GSAP'], note: 'Crafts responsive interfaces & interactions' },
  { role: 'Backend Developer', name: 'Meera S.', skills: ['Node.js', 'Express', 'REST'], note: 'Designs APIs, auth & real-time messaging' },
  { role: 'UI/UX Designer', name: 'Diya P.', skills: ['Figma', 'Systems', 'Flows'], note: 'Shapes accessible student experiences' },
  { role: 'Database Developer', name: 'Rohan T.', skills: ['SQL', 'Schema', 'Indexing'], note: 'Models curriculum, resources & graph queries' },
];

const ECOSYSTEM_NODES = [
  { id: 'Students', title: 'Verified Student Network', desc: 'Discover classmates and peers across every branch and semester using university-verified identities.' },
  { id: 'Knowledge', title: 'Curriculum Subject Library', desc: 'Explore university subjects broken down into official syllabus units, prerequisites, and topics.' },
  { id: 'Resources', title: 'Peer-Reviewed Resource Hub', desc: 'Find top-rated YouTube playlists, PDF notes, educational sites, and previous-year papers.' },
  { id: 'Seniors', title: 'Senior-Junior Mentorship', desc: 'Connect directly with experienced seniors for subject strategies, electives, and practical guidance.' },
  { id: 'Projects', title: 'Project Collaboration', desc: 'Team up with developers, designers, and researchers to turn ideas into shipped campus projects.' },
  { id: 'Clubs', title: 'Clubs & Communities', desc: 'Join student organizations, read announcements, and take part in club-level discussions.' },
  { id: 'Events', title: 'Campus Events & Reminders', desc: 'Track hackathons, workshops, and fests with RSVP counts and automated notification reminders.' },
  { id: 'Campus News', title: 'Verified Updates & Map', desc: 'Stay current on university announcements and navigate campus buildings with shortest-path routing.' },
];

const KINETIC_ROW_1 = [
  { text: 'CONNECT', outline: false },
  { text: 'LEARN', outline: true },
  { text: 'COLLABORATE', outline: false },
  { text: 'DISCOVER', outline: true },
];

const KINETIC_ROW_2 = [
  { text: 'BUILD', outline: true },
  { text: 'SHARE', outline: false },
  { text: 'EXPLORE', outline: true },
  { text: 'GROW', outline: false },
];

function KineticSparkle() {
  return (
    <span className="lp-kinetic-sparkle" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="100%" height="100%" fill="currentColor">
        <path d="M16 0 L19.8 12.2 L32 16 L19.8 19.8 L16 32 L12.2 19.8 L0 16 L12.2 12.2 Z" />
      </svg>
    </span>
  );
}

export default function LandingSections({ onNavigatePage, onNavigateLogin, onNavigateSignup }) {
  const rootRef = useRef(null);
  const kineticRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const [subjects, setSubjects] = useState([]);
  const [resources, setResources] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [activeAcademicTab, setActiveAcademicTab] = useState('library');
  const [activeNode, setActiveNode] = useState(ECOSYSTEM_NODES[0]);

  useEffect(() => {
    api.getSubjects().then((r) => r.success && setSubjects(r.data?.slice(0, 3) || [])).catch(() => {});
    api.getResources().then((r) => r.success && setResources(r.data?.slice(0, 4) || [])).catch(() => {});
    api.getClubs().then((r) => r.success && setClubs(r.data?.slice(0, 2) || [])).catch(() => {});
    api.getEvents().then((r) => r.success && setEvents(r.data?.slice(0, 2) || [])).catch(() => {});
    api.getNews({ limit: 2 }).then((r) => r.success && setNews(r.data || [])).catch(() => {});
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (kineticRef.current && row1Ref.current && row2Ref.current) {
          gsap.fromTo(
            row1Ref.current,
            { xPercent: 4 },
            {
              xPercent: -34,
              ease: 'none',
              scrollTrigger: {
                trigger: kineticRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
          gsap.fromTo(
            row2Ref.current,
            { xPercent: -34 },
            {
              xPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: kineticRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }

        gsap.utils.toArray('.lp-reveal', rootRef.current).forEach((el) => {
          gsap.from(el, {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const displaySubjects = subjects.length
    ? subjects
    : [
        { id: 1, code: 'CS301', name: 'Database Management Systems', semester: 'Semester 5', units_count: 5 },
        { id: 2, code: 'CS202', name: 'Data Structures & Algorithms', semester: 'Semester 3', units_count: 3 },
        { id: 3, code: 'AI302', name: 'Machine Learning Foundations', semester: 'Semester 5', units_count: 2 },
      ];

  const displayResources = resources.length
    ? resources
    : [
        { id: 1, title: 'DBMS Normalization & BCNF Notes', resource_type: 'pdf_notes', subject_name: 'DBMS', rating_avg: 4.9 },
        { id: 2, title: 'SQL & Relational Algebra Playlist', resource_type: 'youtube_playlist', subject_name: 'DBMS', rating_avg: 4.8 },
        { id: 3, title: 'End-Sem Previous Year Papers', resource_type: 'pyq', subject_name: 'DSA', rating_avg: 4.7 },
        { id: 4, title: 'Interactive SQL Practice Guide', resource_type: 'website', subject_name: 'DBMS', rating_avg: 4.9 },
      ];

  return (
    <div className="lp-sections" ref={rootRef}>
      {/* SCROLL-DRIVEN KINETIC TYPOGRAPHY */}
      <section className="lp-kinetic-wrap" ref={kineticRef} aria-label="AVINIQ core pillars">
        <div className="lp-kinetic-sticky">
          <div className="lp-kinetic-row" ref={row1Ref}>
            {[...KINETIC_ROW_1, ...KINETIC_ROW_1].map((item, idx) => (
              <React.Fragment key={`r1-${idx}`}>
                <span className={`lp-kinetic-word${item.outline ? ' lp-kinetic-word--outline' : ''}`}>
                  {item.text}
                </span>
                <KineticSparkle />
              </React.Fragment>
            ))}
          </div>

          <div className="lp-kinetic-row" ref={row2Ref}>
            {[...KINETIC_ROW_2, ...KINETIC_ROW_2].map((item, idx) => (
              <React.Fragment key={`r2-${idx}`}>
                <span className={`lp-kinetic-word${item.outline ? ' lp-kinetic-word--outline' : ''}`}>
                  {item.text}
                </span>
                <KineticSparkle />
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1 — INTRODUCING AVINIQ */}
      <section id="explore-aviniq" className="lp-sec lp-reveal">
        <div className="lp-intro-grid">
          <div>
            <h2 className="lp-h2">
              MORE THAN A CAMPUS.<br />
              A <span className="lp-red">CONNECTED</span> ECOSYSTEM.
            </h2>
            <p className="lp-lead">
              Your college life is bigger than classrooms and lectures. AVINIQ brings students, knowledge, opportunities and campus experiences together in one intelligent ecosystem.
            </p>
            <div className="lp-pillars">
              <div className="lp-pillar">
                <strong>CONNECT</strong>
                <p>Meet peers, seniors and like-minded students across branches.</p>
              </div>
              <div className="lp-pillar">
                <strong>LEARN</strong>
                <p>Discover academic resources, notes and curriculum knowledge.</p>
              </div>
              <div className="lp-pillar">
                <strong>GROW</strong>
                <p>Collaborate, participate and build meaningful campus experiences.</p>
              </div>
            </div>
          </div>

          <svg viewBox="0 0 420 300" style={{ width: '100%', height: 'auto' }} aria-label="Interconnected campus network diagram">
            <g stroke="#C90012" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.65">
              <line x1="210" y1="150" x2="80" y2="65" />
              <line x1="210" y1="150" x2="340" y2="65" />
              <line x1="210" y1="150" x2="75" y2="235" />
              <line x1="210" y1="150" x2="345" y2="235" />
            </g>
            {[
              { x: 80, y: 65, label: 'PEERS' },
              { x: 340, y: 65, label: 'KNOWLEDGE' },
              { x: 75, y: 235, label: 'PROJECTS' },
              { x: 345, y: 235, label: 'CAMPUS' },
            ].map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="36" fill="var(--card)" stroke="var(--border)" strokeWidth="2" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">{n.label}</text>
              </g>
            ))}
            <circle cx="210" cy="150" r="46" fill="#C90012" />
            <text x="210" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">AVINIQ</text>
          </svg>
        </div>
      </section>

      {/* SECTION 2 — CONNECT BEYOND CLASSROOMS */}
      <section id="landing-features" className="lp-sec--tinted lp-reveal">
        <div className="lp-sec-inner lp-sec" style={{ borderBottom: 'none' }}>
          <div className="lp-connect-grid">
            <div>
              <h2 className="lp-h2">
                YOUR PEOPLE.<br />
                YOUR COMMUNITY.<br />
                <span className="lp-red">YOUR CAMPUS.</span>
              </h2>
              <p className="lp-lead">
                Discover students who share your interests, connect with seniors, exchange ideas and build relationships beyond your classroom.
              </p>
              <div className="lp-feature-list">
                <div className="lp-feature-item">
                  <h3>Student Discovery</h3>
                  <p>Explore profiles across branches and semesters by shared interests and skills.</p>
                </div>
                <div className="lp-feature-item">
                  <h3>Social Networking</h3>
                  <p>Share posts and images, react through likes and comments, and save highlights.</p>
                </div>
                <div className="lp-feature-item">
                  <h3>Senior-Junior Connections</h3>
                  <p>Discover experienced seniors and start conversations through direct messaging.</p>
                </div>
              </div>
            </div>

            <div className="lp-profiles-stack">
              {SAMPLE_PROFILES.map((p) => (
                <div key={p.name} className="lp-profile-card">
                  <div style={{ fontWeight: '700', fontSize: '15px' }}>{p.name}</div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>{p.meta}</div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.45', margin: '0 0 10px' }}>{p.bio}</p>
                  <div>
                    {p.tags.map((t) => (
                      <span key={t} className={`lp-tag ${t === 'Senior' ? 'lp-tag--red' : ''}`}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — YOUR ACADEMIC WORLD, REIMAGINED */}
      <section id="landing-knowledge" className="lp-sec lp-reveal">
        <div className="lp-academic-split">
          <div>
            <h2 className="lp-h2">
              STOP SEARCHING EVERYWHERE.<br />
              <span className="lp-red">START LEARNING</span> TOGETHER.
            </h2>
            <p className="lp-lead">
              Your subjects, notes, playlists and academic resources — organized around your actual university curriculum.
            </p>
            <div className="lp-feature-list">
              <div className="lp-feature-item">
                <h3>Curriculum-Aware Subject Library</h3>
                <p>Explore branch, semester, units, topics, and prerequisites in one place.</p>
              </div>
              <div className="lp-feature-item">
                <h3>Peer & Senior Recommendations</h3>
                <p>Surface YouTube playlists, PDF notes, websites, PYQs, and exam strategies.</p>
              </div>
            </div>
          </div>

          <div className="lp-academic-board">
            <div className="lp-tab-row">
              {[
                ['library', 'Subject Library'],
                ['resources', 'Study Resources'],
                ['guidance', 'Senior Guidance'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveAcademicTab(id)}
                  className={`lp-tab-btn ${activeAcademicTab === id ? 'lp-tab-btn--active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {activeAcademicTab === 'library' && (
              <div className="lp-resource-grid">
                {displaySubjects.map((s) => (
                  <div key={s.id} className="lp-resource-card">
                    <span className="lp-tag lp-tag--red">{s.code}</span>
                    <div style={{ fontWeight: '700', fontSize: '14px', marginTop: '8px' }}>{s.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{s.semester} · {s.units_count || 4} Units</div>
                  </div>
                ))}
              </div>
            )}

            {activeAcademicTab === 'resources' && (
              <div className="lp-resource-grid">
                {displayResources.map((r) => (
                  <div key={r.id} className="lp-resource-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#C90012', fontWeight: '700' }}>
                      {r.resource_type === 'youtube_playlist' ? <Youtube size={14} /> : r.resource_type === 'pdf_notes' ? <FileText size={14} /> : <BookOpen size={14} />}
                      <span>{r.resource_type.replace('_', ' ')}</span>
                    </div>
                    <div style={{ fontWeight: '700', fontSize: '13.5px', marginTop: '6px' }}>{r.title}</div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>{r.subject_name} · ★ {r.rating_avg || 4.8}</div>
                  </div>
                ))}
              </div>
            )}

            {activeAcademicTab === 'guidance' && (
              <div className="lp-resource-card">
                <strong style={{ color: '#C90012', fontSize: '12px' }}>ILLUSTRATIVE SENIOR TIP · DBMS</strong>
                <div style={{ fontWeight: '700', fontSize: '15px', margin: '6px 0' }}>Mastering 3NF vs BCNF before Mid-Sems</div>
                <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                  Compute attribute closures first, list candidate keys, and verify lossless join decomposition on past papers.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4 — BUILD. COLLABORATE. CREATE. */}
      <section className="lp-sec--dark lp-reveal">
        <div className="lp-sec-inner lp-sec" style={{ borderBottom: 'none' }}>
          <h2 className="lp-h2" style={{ color: '#FFFFFF' }}>
            YOUR NEXT BIG IDEA<br />
            NEEDS THE <span className="lp-red">RIGHT PEOPLE.</span>
          </h2>
          <p className="lp-lead">
            Find students with complementary skills, exchange ideas, collaborate on academic or personal builds, and form hackathon teams.
          </p>

          <div className="lp-team-grid">
            {TEAM_ROLES.map((member) => (
              <div key={member.role} className="lp-team-card">
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#C90012', letterSpacing: '0.06em' }}>{member.role.toUpperCase()}</div>
                <div style={{ fontSize: '16px', fontWeight: '700', margin: '6px 0' }}>{member.name}</div>
                <p style={{ fontSize: '12px', color: '#AAAAAA', margin: '0 0 12px', lineHeight: '1.45' }}>{member.note}</p>
                <div>
                  {member.skills.map((sk) => (
                    <span key={sk} className="lp-tag" style={{ background: '#292929', color: '#FFFFFF' }}>{sk}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — CAMPUS LIFE, ALL IN ONE PLACE */}
      <section id="landing-campus" className="lp-sec lp-reveal">
        <h2 className="lp-h2">
          YOUR CAMPUS.<br />
          YOUR INTERESTS.<br />
          <span className="lp-red">YOUR EXPERIENCE.</span>
        </h2>
        <p className="lp-lead">
          Never miss out on what makes your university exciting. Explore clubs, upcoming events, verified news, achievements, and campus navigation.
        </p>

        <div className="lp-campus-grid">
          <div className="lp-campus-col">
            <div className="lp-editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C90012', fontWeight: '700', fontSize: '12px', marginBottom: '8px' }}>
                <Layers size={15} /> CLUBS & COMMUNITIES
              </div>
              {clubs.length ? clubs.map((c) => (
                <div key={c.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <strong>{c.name}</strong>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{c.tagline || c.category}</div>
                </div>
              )) : <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>Browse student-led clubs, technical societies, and creative collectives.</p>}
            </div>

            <div className="lp-editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C90012', fontWeight: '700', fontSize: '12px', marginBottom: '8px' }}>
                <Calendar size={15} /> EVENTS & ACHIEVEMENTS
              </div>
              {events.length ? events.map((ev) => (
                <div key={ev.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <strong>{ev.title}</strong>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{ev.event_date} · {ev.location}</div>
                </div>
              )) : <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>Discover workshops, hackathons, and student milestones with RSVP reminders.</p>}
            </div>
          </div>

          <div className="lp-campus-col">
            <div className="lp-editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C90012', fontWeight: '700', fontSize: '12px', marginBottom: '8px' }}>
                <Newspaper size={15} /> CAMPUS NEWS
              </div>
              {news.length ? news.map((n) => (
                <div key={n.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <strong>{n.title}</strong>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{n.summary}</div>
                </div>
              )) : <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>Read verified university announcements and campus updates.</p>}
            </div>

            <div className="lp-editorial-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C90012', fontWeight: '700', fontSize: '12px', marginBottom: '8px' }}>
                <MapPin size={15} /> CAMPUS NAVIGATION
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                Search campus buildings, filter facilities, and calculate shortest walking paths across university blocks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — EVERYTHING CONNECTED */}
      <section id="landing-community" className="lp-sec--tinted lp-reveal">
        <div className="lp-sec-inner lp-sec" style={{ borderBottom: 'none' }}>
          <h2 className="lp-h2">
            ONE PLATFORM.<br />
            <span className="lp-red">ENDLESS POSSIBILITIES.</span>
          </h2>
          <p className="lp-lead">
            Select any node in the AVINIQ ecosystem to see how everything connects together.
          </p>

          <div className="lp-eco-grid">
            <div className="lp-node-cloud">
              {ECOSYSTEM_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node)}
                  onMouseEnter={() => setActiveNode(node)}
                  className={`lp-node-btn ${activeNode.id === node.id ? 'lp-node-btn--active' : ''}`}
                >
                  {node.id}
                </button>
              ))}
            </div>

            <div className="lp-node-detail">
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#C90012', letterSpacing: '0.08em', marginBottom: '8px' }}>
                AVINIQ NODE · {activeNode.id.toUpperCase()}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 10px' }}>{activeNode.title}</h3>
              <p style={{ fontSize: '13.5px', color: '#CCCCCC', lineHeight: '1.6', margin: 0 }}>{activeNode.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — FINAL CALL TO ACTION */}
      <section className="lp-sec lp-reveal">
        <div className="lp-cta-box">
          <h2 className="lp-h2">
            YOUR CAMPUS IS WAITING.<br />
            <span className="lp-red">BE PART OF IT.</span>
          </h2>
          <p className="lp-lead" style={{ margin: '0 auto 24px' }}>
            Connect with your people, discover new opportunities, learn from one another and make your college experience count.
          </p>
          <div className="lp-cta-actions">
            <button type="button" className="landing-btn-primary" onClick={onNavigateSignup}>
              <span>JOIN AVINIQ</span>
              <span className="landing-btn-arrow"><ArrowRight size={14} /></span>
            </button>
            <button
              type="button"
              className="landing-btn-outline"
              onClick={() => document.getElementById('explore-aviniq')?.scrollIntoView({ behavior: 'smooth' })}
            >
              EXPLORE THE PLATFORM
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FOOTER */}
      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <div>
            <div style={{ fontWeight: '900', fontSize: '20px', letterSpacing: '0.1em' }}>AVINIQ</div>
            <div style={{ fontSize: '11px', letterSpacing: '0.24em', color: '#C90012', marginTop: '4px', fontWeight: '700' }}>
              INTELLIGENT ECOSYSTEM
            </div>
            <p style={{ fontSize: '13px', color: '#AAAAAA', maxWidth: '42ch', marginTop: '12px', lineHeight: '1.55' }}>
              Connecting students, knowledge and opportunities to create a smarter campus community.
            </p>
          </div>

          <nav className="lp-footer-links" aria-label="Footer navigation">
            {[
              ['Home', () => onNavigatePage?.('home')],
              ['Knowledge', () => onNavigatePage?.('knowledge')],
              ['Clubs', () => onNavigatePage?.('clubs')],
              ['Events', () => onNavigatePage?.('events')],
              ['Campus Map', () => onNavigatePage?.('map')],
              ['Campus News', () => onNavigatePage?.('news')],
              ['Sign In', onNavigateLogin],
              ['Create Account', onNavigateSignup],
            ].map(([label, handler]) => (
              <button key={label} type="button" className="lp-footer-link" onClick={handler}>
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="lp-footer-copy">
          <span>© 2026 AVINIQ — Intelligent Ecosystem.</span>
          <span>Built for university students, clubs & academic collaboration.</span>
        </div>
      </footer>
    </div>
  );
}
