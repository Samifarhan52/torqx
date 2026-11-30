import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  PackageCheck,
  Play,
  Pause,
} from 'lucide-react';
import { HERO_FLIP_SLIDES } from '../data/torqxData';

export default function HeroSection({ onNavigate }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Flip content every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_FLIP_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_FLIP_SLIDES[slideIndex];

  const handleAction = (label) => {
    const lower = label.toLowerCase();
    if (lower.includes('shop') || lower.includes('products')) {
      onNavigate('shop');
    } else if (lower.includes('cart')) {
      onNavigate('checkout');
    } else if (lower.includes('services') || lower.includes('how it works')) {
      onNavigate('services');
    } else {
      onNavigate('book');
    }
  };

  return (
    <section className="hero-section">
      {/* Real Looping 4-Wheeler Workshop Video Background */}
      <div className="hero-video-layer" aria-hidden="true">
        <video
          className="hero-video-el"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="./images/hero-ppf-1.jpg"
        >
          <source src="./videos/hero-ppf.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="hero-scrim" />
      <div className="hero-grid-overlay" />

      <div className="hero-main-wrap">
        <div className="container">
          <div className="hero-editorial-box">
            <div className="hero-live-pill">
              <span className="live-dot" />
              <span>CAR &amp; BIKE PPF • DISMANTLE &amp; FIXING • PARTS STORE</span>
            </div>

            {/* 3-Second Flipping Content Stage */}
            <div
              className="flip-stage"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div key={slideIndex} className="flip-card-anim">
                <div className="hero-kicker">{currentSlide.kicker}</div>
                <h1 className="hero-title">
                  {currentSlide.titlePrefix} <span>{currentSlide.titleAccent}</span>{' '}
                  {currentSlide.titleSuffix}
                </h1>
                <p className="hero-desc">{currentSlide.desc}</p>
              </div>
            </div>

            <div className="flip-controls">
              <div className="flip-progress-track" title="Changes every 3 seconds">
                {!isPaused && <div key={`bar-${slideIndex}`} className="flip-progress-fill" />}
              </div>

              <div className="flip-dots" role="tablist" aria-label="Hero Highlights">
                {HERO_FLIP_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.kicker}
                    type="button"
                    aria-label={`Show slide ${idx + 1}`}
                    className={`flip-dot-btn ${idx === slideIndex ? 'active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="btn btn-hero-ghost btn-sm"
                style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? <Play size={12} /> : <Pause size={12} />}
                <span>{isPaused ? 'Resume' : '3s Flip'}</span>
              </button>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => handleAction(currentSlide.primaryCta)}
              >
                <CalendarCheck size={18} />
                <span>{currentSlide.primaryCta}</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-hero-ghost btn-lg"
                onClick={() => handleAction(currentSlide.secondaryCta)}
              >
                <PackageCheck size={18} />
                <span>{currentSlide.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
