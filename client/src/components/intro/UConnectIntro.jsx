import React, { useEffect, useState, useCallback } from 'react';
import './UConnectIntro.css';

const HANDS_IMG = '/hands-connection.jpg';

export default function UConnectIntro({ onComplete }) {
  const [exiting, setExiting] = useState(false);

  const finish = useCallback(() => {
    setExiting((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        onComplete?.();
      }, 750);
      return true;
    });
  }, [onComplete]);

  useEffect(() => {
    const img = new Image();
    img.src = HANDS_IMG;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const holdMs = reduced ? 1200 : 4250;
    const timer = setTimeout(finish, holdMs);
    return () => clearTimeout(timer);
  }, [finish]);

  return (
    <div
      className={`uconnect-intro ${exiting ? 'uconnect-intro--exiting' : ''}`}
      role="dialog"
      aria-label="UConnect opening animation"
    >
      <div className="uconnect-intro__stage">
        <img
          src={HANDS_IMG}
          alt=""
          aria-hidden="true"
          className="uconnect-intro__hand-layer uconnect-intro__hand-layer--left"
        />
        <div className="uconnect-intro__spark" />
        <img
          src={HANDS_IMG}
          alt=""
          aria-hidden="true"
          className="uconnect-intro__hand-layer uconnect-intro__hand-layer--right"
        />
      </div>

      <div className="uconnect-intro__brand">
        <h1 className="uconnect-intro__logo">UCONNECT</h1>
        <p className="uconnect-intro__tagline">CAMPUS SOCIAL MEDIA</p>
      </div>

      <button type="button" className="uconnect-intro__skip" onClick={finish}>
        Skip Intro
      </button>
    </div>
  );
}
