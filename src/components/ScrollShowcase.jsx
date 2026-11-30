import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const CHAPTERS = [
  {
    num: '01',
    kicker: 'CAR & BIKE PPF',
    title: 'Invisible Armor. Self-Healing Clarity.',
    desc: 'Optical-clear 8-mil protection film wrapped around every panel and bike fairing to stop stone chips, swirl marks, and daily scratches.',
    image: './images/hero-ppf-1.jpg',
    action: 'services',
    cta: 'Explore Services',
  },
  {
    num: '02',
    kicker: 'CAR DISMANTLE & FIXING',
    title: 'We Open, Wrap & Refix Tightly.',
    desc: 'Bumpers, headlamps, and trims safely dismantled for seamless film wrapping—or bring your already-opened vehicle for precision clip replacement and refitting.',
    image: './images/dismantle-bay.jpg',
    action: 'book',
    cta: 'Get A Quote',
  },
  {
    num: '03',
    kicker: '2-WHEELER & STOCK HUB',
    title: 'Bikes, Scooters & Complete Stock.',
    desc: 'Superbike fuel-tank PPF, scooter meter guards, full TPU rolls, bumper clip boxes, and install tools ready to order online with instant receipts.',
    image: './images/bike-ppf.jpg',
    action: 'shop',
    cta: 'Browse PPF Stock',
  },
];

export default function ScrollShowcase({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { threshold: 0.45 }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="scroll-showcase-section">
      <div className="container">
        <div className="scroll-showcase-grid">
          {/* Sticky Architectural Image & Watermark Numeral Frame */}
          <div className="scroll-sticky-col">
            <div className="scroll-media-stage">
              {CHAPTERS.map((ch, idx) => (
                <img
                  key={ch.num}
                  src={ch.image}
                  alt={ch.title}
                  className={`scroll-stage-img ${idx === activeIdx ? 'active' : ''}`}
                />
              ))}
              <div className="scroll-stage-overlay" />
              <div className="scroll-numeral">{CHAPTERS[activeIdx].num}</div>
              <div className="scroll-stage-caption">
                <span>{CHAPTERS[activeIdx].kicker}</span>
                <strong>{CHAPTERS[activeIdx].title}</strong>
              </div>
            </div>
          </div>

          {/* Scrolling Chapters */}
          <div className="scroll-chapters-col">
            {CHAPTERS.map((ch, idx) => (
              <div
                key={ch.num}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                data-idx={idx}
                className={`scroll-chapter-card ${idx === activeIdx ? 'is-active' : ''}`}
              >
                <div className="scroll-chapter-mobile-media">
                  <img src={ch.image} alt={ch.title} />
                  <span className="scroll-chapter-mobile-num">{ch.num}</span>
                </div>
                <div className="scroll-chapter-top">
                  <span className="scroll-chapter-num">{ch.num}</span>
                  <span className="scroll-chapter-kicker">{ch.kicker}</span>
                </div>
                <h3 className="scroll-chapter-title">{ch.title}</h3>
                <p className="scroll-chapter-desc">{ch.desc}</p>
                <button
                  type="button"
                  className="btn-wipe"
                  onClick={() => onNavigate(ch.action)}
                >
                  <span>{ch.cta}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
