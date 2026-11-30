import React, { useState } from 'react';
import { CheckCircle2, CalendarCheck, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { SERVICES } from '../data/torqxData';
import { formatINR } from '../utils/whatsapp';

const CATEGORIES = ['All', 'Car (4-Wheeler)', 'Bike (2-Wheeler)', 'Dismantle & Fixing', 'Coatings & Care'];

export default function ServicesPage({ onBookService, onNavigate }) {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCat);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Torqx Studio Services</h1>
            <p className="section-sub">
              Every service supports studio drop-off or doorstep pickup. When booking, tell us if
              your vehicle is already opened/dismantled or needs full disassembly and refixing.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('book')}
          >
            <CalendarCheck size={16} />
            <span>Get A Quote</span>
          </button>
        </div>

        <div className="filter-bar">
          <div className="pill-group">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((srv, idx) => (
            <Reveal key={srv.id} delay={idx * 70}>
              <article className="card" style={{ height: '100%' }}>
                <div className="card-media">
                  <img src={srv.image} alt={srv.title} />
                  <span className="card-tag">{srv.tag}</span>
                </div>
                <div className="card-body">
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#9e1b22', fontWeight: 600 }}>
                    {srv.category} • Est. {srv.duration}
                  </div>
                  <h2 className="card-title">{srv.title}</h2>
                  <p className="card-desc">{srv.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: '#334155' }}
                      >
                        <CheckCircle2 size={14} color="#16a34a" style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="price-row" style={{ marginTop: 'auto', paddingTop: 14 }}>
                    <div>
                      <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'block' }}>
                        Starting from
                      </span>
                      <span className="price-tag">{formatINR(srv.price)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onBookService(srv)}
                    >
                      <span>Get A Quote</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
