'use client';

import React from 'react';
import Link from 'next/link';

export function KineticHero() {
  return (
    <>
      <div className="opening__video-wrap" aria-hidden="true">
        <img
          className="opening__video"
          src="/videos/hero-bg.webp"
          alt=""
          decoding="async"
          fetchPriority="high"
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
