import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { LogIn, LogOut, UserPlus, Compass, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AviniqLogo from '../components/common/AviniqLogo';
import LandingSections from '../components/landing/LandingSections';
import './LandingPage.css';

const LANDING_NAV_ITEMS = [
  { id: 'landing-home', label: 'Home' },
  { id: 'explore-aviniq', label: 'About' },
  { id: 'landing-features', label: 'Features' },
  { id: 'landing-knowledge', label: 'Knowledge' },
  { id: 'landing-campus', label: 'Campus' },
  { id: 'landing-community', label: 'Community' },
];

/* Swap in your own SVG/PNG by adding imgSrc to any entry */
const CROWD_CHARACTERS = [
  { x: -2, row: 0, hair: 'hat', face: 'glasses', shirt: 'white', pants: 'black', shoe: 'black', pose: 'sides', accent: false },
  { x: 5, row: 0, hair: 'bald', face: 'beard', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'pockets', accent: false },
  { x: 12, row: 0, hair: 'bun', face: 'none', shirt: 'white', pants: 'black', shoe: 'red', pose: 'wave', accent: true },
  { x: 19, row: 0, hair: 'curly', face: 'glasses', shirt: 'black', pants: 'white', shoe: 'black', pose: 'sides', accent: false },
  { x: 26, row: 0, hair: 'cap', face: 'mustache', shirt: 'striped', pants: 'black', shoe: 'black', pose: 'chin', accent: false },
  { x: 33, row: 0, hair: 'afro', face: 'none', shirt: 'black', pants: 'black', shoe: 'red', pose: 'sides', accent: true },
  { x: 40, row: 0, hair: 'hijab', face: 'glasses', shirt: 'black', pants: 'white', shoe: 'black', pose: 'crossed', accent: false },
  { x: 47, row: 0, hair: 'bald', face: 'sunglasses', shirt: 'white', pants: 'black', shoe: 'black', pose: 'sides', accent: false },
  { x: 54, row: 0, hair: 'curly', face: 'none', shirt: 'black', pants: 'red', shoe: 'black', pose: 'wave', accent: true },
  { x: 61, row: 0, hair: 'hat', face: 'beard', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'pockets', accent: false },
  { x: 68, row: 0, hair: 'hijab', face: 'glasses', shirt: 'black', pants: 'black', shoe: 'black', pose: 'sides', accent: false },
  { x: 75, row: 0, hair: 'bun', face: 'none', shirt: 'white', pants: 'black', shoe: 'red', pose: 'chin', accent: true },
  { x: 82, row: 0, hair: 'cap', face: 'beard', shirt: 'black', pants: 'white', shoe: 'black', pose: 'sides', accent: false },
  { x: 89, row: 0, hair: 'curly', face: 'sunglasses', shirt: 'striped', pants: 'black', shoe: 'black', pose: 'sides', accent: false },

  { x: 1, row: 1, hair: 'curly', face: 'beard', shirt: 'white', pants: 'black', shoe: 'black', pose: 'mug', accent: false },
  { x: 9, row: 1, hair: 'bun', face: 'glasses', shirt: 'black', pants: 'red', shoe: 'black', pose: 'sides', accent: true },
  { x: 17, row: 1, hair: 'cap', face: 'none', shirt: 'striped', pants: 'black', shoe: 'black', pose: 'phone', accent: false },
  { x: 25, row: 1, hair: 'afro', face: 'sunglasses', shirt: 'black', pants: 'white', shoe: 'black', pose: 'crossed', accent: false },
  { x: 33, row: 1, hair: 'bald', face: 'eyepatch', shirt: 'white', pants: 'black', shoe: 'red', pose: 'pockets', accent: false },
  { x: 41, row: 1, hair: 'curly', face: 'none', shirt: 'white', pants: 'black', shoe: 'black', pose: 'wave', accent: true },
  { x: 49, row: 1, hair: 'hat', face: 'mustache', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'chin', accent: false },
  { x: 57, row: 1, hair: 'bun', face: 'none', shirt: 'black', pants: 'white', shoe: 'black', pose: 'sides', accent: false },
  { x: 65, row: 1, hair: 'hijab', face: 'sunglasses', shirt: 'white', pants: 'black', shoe: 'red', pose: 'mug', accent: true },
  { x: 73, row: 1, hair: 'curly', face: 'beard', shirt: 'black', pants: 'black', shoe: 'black', pose: 'shoulder', accent: false },
  { x: 81, row: 1, hair: 'cap', face: 'none', shirt: 'white', pants: 'black', shoe: 'black', pose: 'sides', accent: false },
  { x: 89, row: 1, hair: 'hat', face: 'glasses', shirt: 'black', pants: 'red', shoe: 'black', pose: 'pockets', accent: false },

  { x: -1, row: 2, hair: 'hat', face: 'none', shirt: 'black', pants: 'white', shoe: 'black', pose: 'phone', accent: false },
  { x: 8, row: 2, hair: 'curly', face: 'beard', shirt: 'white', pants: 'black', shoe: 'black', pose: 'mug', accent: false },
  { x: 17, row: 2, hair: 'bun', face: 'glasses', shirt: 'striped', pants: 'black', shoe: 'red', pose: 'wave', accent: true },
  { x: 26, row: 2, hair: 'afro', face: 'none', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'pockets', accent: false },
  { x: 35, row: 2, hair: 'cap', face: 'glasses', shirt: 'black', pants: 'white', shoe: 'black', pose: 'phone', accent: false },
  { x: 44, row: 2, hair: 'curly', face: 'none', shirt: 'white', pants: 'red', shoe: 'black', pose: 'shoulder', accent: true },
  { x: 53, row: 2, hair: 'bald', face: 'mustache', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'crossed', accent: false },
  { x: 62, row: 2, hair: 'hat', face: 'glasses', shirt: 'striped', pants: 'black', shoe: 'red', pose: 'chin', accent: true },
  { x: 71, row: 2, hair: 'afro', face: 'beard', shirt: 'white', pants: 'black', shoe: 'black', pose: 'phone', accent: true },
  { x: 80, row: 2, hair: 'curly', face: 'eyepatch', shirt: 'black', pants: 'white', shoe: 'black', pose: 'sides', accent: false },
  { x: 89, row: 2, hair: 'hijab', face: 'glasses', shirt: 'black', pants: 'black', shoe: 'black', pose: 'mug', accent: false },

  { x: 2, row: 3, hair: 'bun', face: 'none', shirt: 'black', pants: 'white', shoe: 'black', pose: 'sides', fullLegs: true, accent: false },
  { x: 15, row: 3, hair: 'hat', face: 'beard', shirt: 'jacket', pants: 'black', shoe: 'red', pose: 'pockets', fullLegs: false, accent: false },
  { x: 29, row: 3, hair: 'curly', face: 'glasses', shirt: 'black', pants: 'black', shoe: 'black', pose: 'mug', fullLegs: true, accent: true },
  { x: 43, row: 3, hair: 'afro', face: 'none', shirt: 'striped', pants: 'red', shoe: 'black', pose: 'wave', fullLegs: false, accent: false },
  { x: 57, row: 3, hair: 'cap', face: 'mustache', shirt: 'jacket', pants: 'black', shoe: 'black', pose: 'phone', fullLegs: true, accent: false },
  { x: 71, row: 3, hair: 'bald', face: 'glasses', shirt: 'white', pants: 'black', shoe: 'red', pose: 'shoulder', fullLegs: false, accent: false },
  { x: 85, row: 3, hair: 'bun', face: 'sunglasses', shirt: 'white', pants: 'black', shoe: 'black', pose: 'crossed', fullLegs: true, accent: false },
];

function Arm({ side, pose, sleeveFill }) {
  const ink = '#000000';
  const white = '#FFFFFF';
  const isLeft = side === 'left';

  if (pose === 'mug' && !isLeft) {
    return (
      <g className="arm-right arm-still">
        <path d="M96 70 L114 96 L100 112" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M96 70 L114 96 L100 112" stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="99" cy="112" r="6.5" fill={white} stroke={ink} strokeWidth="2.6" />
        <rect x="82" y="102" width="14" height="16" rx="2" fill={white} stroke={ink} strokeWidth="2.4" />
        <path d="M96 106 C101 106 101 114 96 114" fill="none" stroke={ink} strokeWidth="2.2" />
      </g>
    );
  }
  if (pose === 'phone' && isLeft) {
    return (
      <g className="arm-left arm-still">
        <path d="M44 70 L28 96 L38 78" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M44 70 L28 96 L38 78" stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="38" cy="78" r="6" fill={white} stroke={ink} strokeWidth="2.6" />
        <rect x="24" y="62" width="11" height="19" rx="2" fill={white} stroke={ink} strokeWidth="2.4" transform="rotate(-12 29 71)" />
      </g>
    );
  }
  if (pose === 'wave' && !isLeft) {
    return (
      <g className="arm-right">
        <path d="M96 70 L114 48 L118 28" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M96 70 L114 48 L118 28" stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="118" cy="25" r="7" fill={white} stroke={ink} strokeWidth="2.6" />
      </g>
    );
  }
  if (pose === 'chin' && !isLeft) {
    return (
      <g className="arm-right">
        <path d="M96 70 L112 90 L78 58" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M96 70 L112 90 L78 58" stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="77" cy="57" r="6.5" fill={white} stroke={ink} strokeWidth="2.6" />
      </g>
    );
  }
  if (pose === 'shoulder' && !isLeft) {
    return (
      <g className="arm-right">
        <path d="M96 70 L124 66 L136 72" stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M96 70 L124 66 L136 72" stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="136" cy="72" r="6.5" fill={white} stroke={ink} strokeWidth="2.6" />
      </g>
    );
  }
  if (pose === 'pockets') {
    const sx = isLeft ? 44 : 96;
    const ex = isLeft ? 32 : 108;
    const hx = isLeft ? 47 : 93;
    return (
      <g className={isLeft ? 'arm-left' : 'arm-right'}>
        <path d={`M${sx} 70 L${ex} 98 L${hx} 122`} stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M${sx} 70 L${ex} 98 L${hx} 122`} stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    );
  }
  if (pose === 'crossed') {
    const sx = isLeft ? 44 : 96;
    const ex = isLeft ? 34 : 106;
    const hx = isLeft ? 84 : 56;
    const hy = isLeft ? 94 : 98;
    return (
      <g className={isLeft ? 'arm-left' : 'arm-right'}>
        <path d={`M${sx} 70 L${ex} 94 L${hx} ${hy}`} stroke={ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M${sx} 70 L${ex} 94 L${hx} ${hy}`} stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={hx} cy={hy} r="6" fill={white} stroke={ink} strokeWidth="2.5" />
      </g>
    );
  }

  const sx = isLeft ? 44 : 96;
  const hx = isLeft ? 34 : 106;
  return (
    <g className={isLeft ? 'arm-left' : 'arm-right'}>
      <path d={`M${sx} 70 L${hx} 122`} stroke={ink} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={`M${sx} 70 L${hx} 122`} stroke={sleeveFill} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      <circle cx={hx} cy="126" r="6.5" fill={white} stroke={ink} strokeWidth="2.6" />
    </g>
  );
}

function CrowdPersonSVG({ char }) {
  if (char.imgSrc) return <img src={char.imgSrc} alt="" loading="lazy" />;

  const red = '#CC0000';
  const ink = '#000000';
  const white = '#FFFFFF';
  const hairFill = char.accent ? red : ink;
  const bodyFill = char.accent && char.shirt === 'black' ? red : char.shirt === 'black' ? ink : white;
  const pantsFill = char.pants === 'red' ? red : char.pants === 'white' ? white : ink;
  const shoeFill = char.shoe === 'red' ? red : ink;

  return (
    <svg viewBox="0 0 140 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="leg-left">
        <rect x="50" y="132" width="16" height="82" rx="6" fill={pantsFill} stroke={ink} strokeWidth="3" />
        <path d="M46 212 H68 C73 212 75 224 68 224 H46 Z" fill={shoeFill} stroke={ink} strokeWidth="2.8" />
      </g>
      <g className="leg-right">
        <rect x="74" y="132" width="16" height="82" rx="6" fill={pantsFill} stroke={ink} strokeWidth="3" />
        <path d="M72 212 H94 C99 212 101 224 94 224 H72 Z" fill={shoeFill} stroke={ink} strokeWidth="2.8" />
      </g>

      <Arm side="left" pose={char.pose} sleeveFill={bodyFill} />

      <g className="torso">
        <path d="M44 74 C44 62 96 62 96 74 L98 136 H42 Z" fill={bodyFill} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        {char.shirt === 'striped' && (
          <>
            <line x1="46" y1="84" x2="94" y2="84" stroke={ink} strokeWidth="2.4" />
            <line x1="45" y1="98" x2="95" y2="98" stroke={ink} strokeWidth="2.4" />
            <line x1="45" y1="112" x2="95" y2="112" stroke={ink} strokeWidth="2.4" />
          </>
        )}
        {char.shirt === 'jacket' && (
          <>
            <path d="M60 64 V134 M80 64 V134" stroke={ink} strokeWidth="2.6" />
            <path d="M60 64 L66 80 M80 64 L74 80" stroke={ink} strokeWidth="2.4" />
          </>
        )}
      </g>

      <Arm side="right" pose={char.pose} sleeveFill={bodyFill} />

      <g className="head">
        {char.hair === 'afro' && <circle cx="70" cy="32" r="27" fill={hairFill} stroke={ink} strokeWidth="2.8" />}
        {char.hair === 'curly' && (
          <path d="M44 38 C38 22 50 8 70 10 C90 8 102 22 96 38 C90 28 50 28 44 38 Z" fill={hairFill} stroke={ink} strokeWidth="2.8" />
        )}
        {char.hair === 'bun' && (
          <>
            <circle cx="70" cy="12" r="9" fill={hairFill} stroke={ink} strokeWidth="2.6" />
            <path d="M48 34 C48 14 92 14 92 34 Z" fill={hairFill} stroke={ink} strokeWidth="2.8" />
          </>
        )}
        {char.hair === 'hijab' && (
          <path d="M42 44 C40 12 100 12 98 44 L102 72 H38 Z" fill={hairFill} stroke={ink} strokeWidth="2.8" />
        )}
        {char.hair === 'cap' && (
          <>
            <path d="M46 28 C48 12 92 12 94 28 Z" fill={hairFill} stroke={ink} strokeWidth="2.8" />
            <path d="M44 28 H104" stroke={ink} strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}
        {char.hair === 'hat' && (
          <>
            <ellipse cx="70" cy="27" rx="32" ry="5" fill={hairFill} stroke={ink} strokeWidth="2.6" />
            <path d="M52 26 L56 10 H84 L88 26 Z" fill={hairFill} stroke={ink} strokeWidth="2.6" />
          </>
        )}
        {char.hair === 'bald' && <path d="M56 18 Q70 13 82 18" stroke={ink} strokeWidth="2" strokeLinecap="round" />}

        <circle cx="70" cy="40" r="19" fill={white} stroke={ink} strokeWidth="2.8" />
        <circle cx="63" cy="40" r="2.2" fill={ink} />
        <circle cx="77" cy="40" r="2.2" fill={ink} />
        <path d="M65 50 Q70 54 75 50" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

        {char.face === 'glasses' && (
          <>
            <circle cx="62" cy="40" r="6" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="78" cy="40" r="6" fill="none" stroke={ink} strokeWidth="2" />
            <line x1="68" y1="40" x2="72" y2="40" stroke={ink} strokeWidth="2" />
          </>
        )}
        {char.face === 'sunglasses' && (
          <>
            <rect x="55" y="35" width="13" height="9" rx="2" fill={ink} />
            <rect x="72" y="35" width="13" height="9" rx="2" fill={ink} />
            <line x1="68" y1="39" x2="72" y2="39" stroke={ink} strokeWidth="2" />
          </>
        )}
        {char.face === 'eyepatch' && (
          <>
            <line x1="50" y1="32" x2="90" y2="44" stroke={ink} strokeWidth="2" />
            <circle cx="78" cy="40" r="5.5" fill={ink} />
          </>
        )}
        {char.face === 'beard' && <path d="M51 44 C51 64 89 64 89 44 C84 50 56 50 51 44 Z" fill={hairFill} />}
        {char.face === 'mustache' && (
          <path d="M60 49 Q65 45 70 49 Q75 45 80 49" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}

export default function LandingPage({ onNavigateHome, onNavigatePage, onNavigateLogin, onNavigateSignup }) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const [activeNav, setActiveNav] = useState('landing-home');
  const scrollLockUntilRef = useRef(0);
  const navBtnRefs = useRef({});

  useEffect(() => {
    const visibleRatios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return;
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        if (window.scrollY < 120) {
          setActiveNav('landing-home');
          return;
        }
        let bestId = null;
        let bestRatio = 0;
        LANDING_NAV_ITEMS.forEach(({ id }) => {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId && bestRatio > 0) {
          setActiveNav(bestId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0, 0.15, 0.35, 0.6] }
    );

    LANDING_NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const btn = navBtnRefs.current[activeNav];
    if (btn && btn.parentElement && btn.parentElement.scrollWidth > btn.parentElement.clientWidth) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeNav]);

  const handleNavClick = (id) => {
    setActiveNav(id);
    scrollLockUntilRef.current = Date.now() + 750;
    if (id === 'landing-home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const crowdWithMotion = useMemo(
    () =>
      CROWD_CHARACTERS.map((char, idx) => {
        const dir = Math.random() > 0.5 ? 1 : -1;
        const dist = Math.round(20 + Math.random() * 60);
        const rowSpeed = 1 - char.row * 0.12;
        const dur = ((4.5 + Math.random() * 5) * rowSpeed).toFixed(2);
        const stepDur = ((0.7 + Math.random() * 0.35) * rowSpeed).toFixed(2);
        const delay = (-(Math.random() * Number(dur))).toFixed(2);
        return { ...char, id: idx, dir, dist, dur, stepDur, delay };
      }),
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-page">
        <header className="landing-header">
          <div className="landing-brand">
            <AviniqLogo size="sm" tone="auto" showTagline={true} hideTaglineOnMobile={true} />
          </div>

          <nav className="landing-pill-nav" aria-label="Landing page sections">
            {LANDING_NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => { navBtnRefs.current[item.id] = el; }}
                  type="button"
                  className={`landing-pill-item${isActive ? ' is-active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="landingNavPill"
                      className="landing-pill-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
                    />
                  )}
                  <span className="landing-pill-label">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <nav className="landing-auth-bar" aria-label="Account actions">
            <button
              type="button"
              className="landing-btn-outline"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
            {user ? (
              <>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Signed in as <strong style={{ color: 'var(--text-primary)' }}>{user.name}</strong>
                </span>
                <button type="button" className="landing-btn-primary" onClick={onNavigateHome}>
                  <span>Open Home</span>
                  <span className="landing-btn-arrow">
                    <Compass size={14} />
                  </span>
                </button>
                <button type="button" className="landing-btn-outline" onClick={logout}>
                  <LogOut size={15} /> Sign Out
                </button>
              </>
            ) : (
              <>
                <button type="button" className="landing-btn-outline" onClick={onNavigateLogin}>
                  <LogIn size={15} /> Sign In
                </button>
                <button type="button" className="landing-btn-primary" onClick={onNavigateSignup}>
                  <span>Create Account</span>
                  <span className="landing-btn-arrow">
                    <UserPlus size={14} />
                  </span>
                </button>
              </>
            )}
          </nav>
        </header>

        <div id="landing-home" className="landing-hero-fold">

      <main className="landing-center">
        <h1 className="landing-title">
          FIND YOUR <span className="landing-title-accent">PEER.</span>
        </h1>
        <p className="landing-subtitle">
          Meet Everybody Around You, Make new Friends You Havn&apos;t Met Yet
        </p>
      </main>

      <div className="crowd-stage" aria-label="Animated illustrated campus crowd">
        <svg className="crowd-backdrop" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice" fill="none" stroke="#000" strokeWidth="2.2">
          <rect x="24" y="34" width="110" height="306" />
          <rect x="42" y="54" width="18" height="18" />
          <rect x="72" y="54" width="18" height="18" />
          <rect x="102" y="54" width="18" height="18" />
          <rect x="42" y="84" width="18" height="18" />
          <rect x="72" y="84" width="18" height="18" />
          <rect x="102" y="84" width="18" height="18" />

          <rect x="160" y="72" width="140" height="268" />
          <rect x="180" y="92" width="20" height="20" />
          <rect x="218" y="92" width="20" height="20" />
          <rect x="256" y="92" width="20" height="20" />
          <rect x="180" y="124" width="20" height="20" />
          <rect x="218" y="124" width="20" height="20" />
          <rect x="256" y="124" width="20" height="20" />

          <rect x="850" y="64" width="150" height="276" />
          <rect x="872" y="86" width="22" height="22" />
          <rect x="912" y="86" width="22" height="22" />
          <rect x="952" y="86" width="22" height="22" />
          <rect x="872" y="122" width="22" height="22" />
          <rect x="912" y="122" width="22" height="22" />

          <rect x="1025" y="22" width="140" height="318" />
          <rect x="1046" y="44" width="20" height="20" />
          <rect x="1084" y="44" width="20" height="20" />
          <rect x="1122" y="44" width="20" height="20" />
          <rect x="1046" y="78" width="20" height="20" />
          <rect x="1084" y="78" width="20" height="20" />
          <rect x="1122" y="78" width="20" height="20" />
        </svg>

        {crowdWithMotion.map((char) => (
          <div
            key={char.id}
            className="crowd-person"
            data-row={char.row}
            data-full-legs={char.fullLegs ? 'true' : undefined}
            style={{
              left: `${char.x}%`,
              '--dir': String(char.dir),
              '--dx': `${char.dir * char.dist}px`,
              '--dur': `${char.dur}s`,
              '--step-dur': `${char.stepDur}s`,
              '--delay': `${char.delay}s`,
            }}
          >
            <CrowdPersonSVG char={char} />
          </div>
        ))}
      </div>
      </div>

      <LandingSections
        onNavigatePage={onNavigatePage}
        onNavigateLogin={onNavigateLogin}
        onNavigateSignup={onNavigateSignup}
      />
      </div>
    </MotionConfig>
  );
}
