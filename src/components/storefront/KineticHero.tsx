'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export function KineticHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const tryPlay = () => {
      video.muted = true;
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          setNeedsTap(false);
        }).catch(() => {
          setNeedsTap(true);
        });
      }
    };

    tryPlay();

    const onCanPlay = () => {
      if (video.paused) tryPlay();
    };
    const onPlay = () => setNeedsTap(false);

    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('loadeddata', onCanPlay);
    video.addEventListener('play', onPlay);

    const checkTimer = window.setTimeout(() => {
      if (video.paused) tryPlay();
    }, 600);

    const unlock = () => {
      if (video.paused) tryPlay();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true });

    return () => {
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('loadeddata', onCanPlay);
      video.removeEventListener('play', onPlay);
      window.clearTimeout(checkTimer);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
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

      {needsTap && (
        <button
          type="button"
          className="opening__play-fallback"
          onClick={() => {
            const v = videoRef.current;
            if (v) {
              v.muted = true;
              v.play().then(() => setNeedsTap(false)).catch(() => {});
            }
          }}
        >
          ▶ Play Hero Video
        </button>
      )}
    </>
  );
}
