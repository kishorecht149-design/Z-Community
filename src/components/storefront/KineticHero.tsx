'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export function KineticHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.playsInline = true;
    video.loop = true;

    const tryPlay = () => {
      video.muted = true;
      video.volume = 0;
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    tryPlay();

    const events = ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'];
    events.forEach((ev) => video.addEventListener(ev, tryPlay));

    const onVis = () => {
      if (!document.hidden) tryPlay();
    };
    document.addEventListener('visibilitychange', onVis);

    const retry1 = window.setTimeout(tryPlay, 250);
    const retry2 = window.setTimeout(tryPlay, 900);

    const unlock = () => {
      tryPlay();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('scroll', unlock, { passive: true });
    window.addEventListener('mousemove', unlock, { once: true, passive: true });

    return () => {
      events.forEach((ev) => video.removeEventListener(ev, tryPlay));
      document.removeEventListener('visibilitychange', onVis);
      window.clearTimeout(retry1);
      window.clearTimeout(retry2);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', unlock);
      window.removeEventListener('mousemove', unlock);
    };
  }, []);

  return (
    <>
      <div className="opening__video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          className="opening__video"
          src="/videos/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
        />
        <div className="opening__video-scrim" />
      </div>

      <div className="opening__copy">
        <div className="opening__title-in">
          <h1
            className="m-text-2 opening__title"
            id="opening-title"
            style={{
              fontSize: 'clamp(44px,6.8vw,108px)',
              lineHeight: 0.94,
            }}
          >
            Engineering begins with possibility.
          </h1>
        </div>

        <div className="opening__actions">
          <Link className="m-btn-2" href="/components">
            <span className="m-btn__dot" aria-hidden="true" />
            <span className="m-btn__label">Explore Components</span>
          </Link>
          <Link className="m-btn" href="/projects">
            <span>Explore Projects</span>
          </Link>
        </div>
      </div>
    </>
  );
}
