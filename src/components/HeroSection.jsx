import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  PackageCheck,
  Shield,
  Wrench,
  Truck,
  Package,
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
    if (label.toLowerCase().includes('stock') || label.toLowerCase().includes('shop')) {
      onNavigate('shop');
    } else if (label.toLowerCase().includes('locate')) {
      onNavigate('outlet');
    } else if (label.toLowerCase().includes('services')) {
      onNavigate('services');
    } else if (label.toLowerCase().includes('cart')) {
      onNavigate('checkout');
    } else {
      onNavigate('book');
    }
  };

  return (
    <section className="hero-section">
      {/* Real Looping 4-Wheeler PPF & Detailing Workshop Video Background */}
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
              <span>TORQX STUDIO • 4-WHEELER PPF &amp; DISMANTLE BAY</span>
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
              <div className="flip-progress-track" title="Auto-flips every 3 seconds">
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
                className="btn btn-ghost btn-sm"
                style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? <Play size={12} /> : <Pause size={12} />}
                <span>{isPaused ? 'Resume 3s Flip' : '3s Auto-Flip'}</span>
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
                className="btn btn-secondary btn-lg"
                onClick={() => handleAction(currentSlide.secondaryCta)}
              >
                <PackageCheck size={18} />
                <span>{currentSlide.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sleek Telemetry HUD Strip */}
      <div className="hero-hud-dock">
        <div className="container hero-hud-grid" style={{ padding: 0 }}>
          <div className="hero-hud-cell" onClick={() => onNavigate('services')}>
            <div className="trust-icon">
              <Shield size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>4W &amp; 2W Self-Healing PPF</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                8-Mil Gloss, Stealth &amp; Color TPU
              </div>
            </div>
          </div>

          <div className="hero-hud-cell" onClick={() => onNavigate('book')}>
            <div className="trust-icon">
              <Wrench size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Car Dismantle &amp; Fixing</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Already-Opened or Full Dismantle
              </div>
            </div>
          </div>

          <div className="hero-hud-cell" onClick={() => onNavigate('book')}>
            <div className="trust-icon">
              <Truck size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Bring Ride or Pickup</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Insured Doorstep Collection
              </div>
            </div>
          </div>

          <div className="hero-hud-cell" onClick={() => onNavigate('shop')}>
            <div className="trust-icon">
              <Package size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>4W &amp; 2W Complete Stock</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Cart, Official Receipt &amp; WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
