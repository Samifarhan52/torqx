import React, { useState } from 'react';
import {
  Car,
  Bike,
  Wrench,
  Truck,
  ArrowRight,
  CheckCircle2,
  Star,
  MapPin,
  Plus,
  MessageCircle,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import {
  SERVICES,
  STOCK_ITEMS,
  OUTLET_INFO,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/torqxData';
import { formatINR } from '../utils/whatsapp';

export default function HomePage({ onNavigate, onAddToCart, onBookService }) {
  const [quickVehicle, setQuickVehicle] = useState('4-Wheeler');
  const [quickDismantle, setQuickDismantle] = useState('Needs Full Dismantling & Refixing');
  const featuredServices = SERVICES.slice(0, 3);
  const featuredStock = STOCK_ITEMS.slice(0, 4);

  return (
    <div>
      <HeroSection onNavigate={onNavigate} />

      {/* Interactive Quick Vehicle & Dismantle Configurator */}
      <section
        style={{
          background: 'linear-gradient(180deg, #0b0d13, #07080b)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '34px 0',
        }}
      >
        <div className="container">
          <div
            style={{
              background: 'rgba(18, 22, 32, 0.88)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px 28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 360 }}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                INSTANT BAY CONFIGURATOR
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', lineHeight: 1.05 }}>
                Bring Your Ride or Schedule Pickup
              </h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                Select your vehicle type and whether it is already opened or needs dismantling.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button
                type="button"
                className={`pill-btn ${quickVehicle === '4-Wheeler' ? 'active' : ''}`}
                onClick={() => setQuickVehicle('4-Wheeler')}
              >
                <Car size={14} style={{ display: 'inline', marginRight: 6 }} />
                4-Wheeler PPF
              </button>
              <button
                type="button"
                className={`pill-btn ${quickVehicle === '2-Wheeler' ? 'active' : ''}`}
                onClick={() => setQuickVehicle('2-Wheeler')}
              >
                <Bike size={14} style={{ display: 'inline', marginRight: 6 }} />
                2-Wheeler PPF
              </button>
              <button
                type="button"
                className={`pill-btn ${quickDismantle === 'Already Opened / Dismantled' ? 'active' : ''}`}
                onClick={() => setQuickDismantle('Already Opened / Dismantled')}
              >
                <Wrench size={14} style={{ display: 'inline', marginRight: 6 }} />
                Already Opened
              </button>
              <button
                type="button"
                className={`pill-btn ${quickDismantle === 'Needs Full Dismantling & Refixing' ? 'active' : ''}`}
                onClick={() => setQuickDismantle('Needs Full Dismantling & Refixing')}
              >
                <Truck size={14} style={{ display: 'inline', marginRight: 6 }} />
                Needs Dismantling
              </button>
            </div>

            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onBookService(
                    quickVehicle === '2-Wheeler'
                      ? SERVICES.find((s) => s.id === 'srv-2w-ppf') || SERVICES[0]
                      : SERVICES[0],
                    {
                      vehicleType:
                        quickVehicle === '2-Wheeler'
                          ? '2-Wheeler (Bike / Scooter)'
                          : '4-Wheeler (Car / SUV)',
                      dismantleStatus: quickDismantle,
                    }
                  )
                }
              >
                <span>
                  Book {quickVehicle} ({quickDismantle.includes('Already') ? 'Opened' : 'Full Fix'})
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">PRECISION STUDIO SERVICES</span>
              <h2 className="section-title">PPF, Dismantle &amp; Fixing Under One Roof</h2>
              <p className="section-sub">
                From daily commuters and superbikes to luxury SUVs—every panel is cleaned,
                dismantled where needed, edge-wrapped, and torque-refixed to OEM tolerances.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('services')}
            >
              <span>View All Services</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-3">
            {featuredServices.map((srv) => (
              <article key={srv.id} className="card">
                <div className="card-media">
                  <img src={srv.image} alt={srv.title} />
                  <span className="card-tag">{srv.tag}</span>
                </div>
                <div className="card-body">
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                    {srv.category} • {srv.duration}
                  </div>
                  <h3 className="card-title">{srv.title}</h3>
                  <p className="card-desc">{srv.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', color: '#cbd5e1' }}
                      >
                        <CheckCircle2 size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="price-row" style={{ marginTop: 'auto', paddingTop: 12 }}>
                    <div>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block' }}>
                        Starting from
                      </span>
                      <span className="price-tag">{formatINR(srv.price)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onBookService(srv)}
                    >
                      Book Slot
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dismantle + PPF Workflow Banner */}
      <section
        className="section"
        style={{
          background: 'linear-gradient(180deg, rgba(15,17,23,0.95), rgba(9,10,14,0.98))',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">THE TORQX DISMANTLE ADVANTAGE</span>
              <h2 className="section-title">Why Dismantle &amp; Fixing Matters Before PPF</h2>
              <p className="section-sub">
                Whether your vehicle arrives untouched or already opened from a workshop, our
                dismantle bay ensures seamless hidden edges and factory-tight reassembly.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('book')}
            >
              <span>Specify Your Vehicle State</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            {[
              {
                step: '01',
                title: 'Drop-off or Pickup',
                desc: 'Bring your 4W/2W to Torqx or book doorstep pickup. Note whether the vehicle is already dismantled or closed.',
              },
              {
                step: '02',
                title: 'Precision Dismantle',
                desc: 'Non-marring pry tools safely remove bumpers, headlamps, trims & badges with labeled clip trays.',
              },
              {
                step: '03',
                title: 'Dust-Free PPF Wrap',
                desc: '8-mil TPU film wrapped deep around inner panel lips—zero visible edges, zero peeling under pressure wash.',
              },
              {
                step: '04',
                title: 'OEM Torque Refixing',
                desc: 'Fresh OEM retainers, plastic tab repairs, flush gap alignment, final inspection & receipt handover.',
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 22,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                    marginBottom: 10,
                  }}
                >
                  {item.step}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured 4W & 2W Stock Store */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">4-WHEELER &amp; 2-WHEELER STOCK HUB</span>
              <h2 className="section-title">PPF Rolls, Bike Kits &amp; Fixing Hardware</h2>
              <p className="section-sub">
                Full inventory in stock for installers, workshops, and enthusiasts. Add to cart and
                get an instant itemized receipt sent to WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('shop')}
            >
              <span>Shop All {STOCK_ITEMS.length} Products</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            {featuredStock.map((item) => (
              <article key={item.id} className="card">
                <div className="card-media" style={{ height: 165 }}>
                  <img src={item.image} alt={item.name} />
                  <span className="card-tag">{item.vehicleType}</span>
                </div>
                <div className="card-body">
                  <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                    {item.sku} • {item.stock}
                  </div>
                  <h3 className="card-title" style={{ fontSize: '1rem' }}>
                    {item.name}
                  </h3>
                  <p className="card-desc" style={{ fontSize: '0.83rem' }}>
                    {item.unit}
                  </p>
                  <div className="price-row" style={{ marginTop: 'auto', paddingTop: 8 }}>
                    <div>
                      <span className="price-tag">{formatINR(item.price)}</span>
                      <span className="price-strike">{formatINR(item.mrp)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onAddToCart(item)}
                    >
                      <Plus size={14} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Studio Preview + Reviews */}
      <section
        className="section"
        style={{
          background: 'rgba(15,17,23,0.75)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', marginBottom: 42 }}>
            <div>
              <span className="eyebrow">FLAGSHIP OUTLET EXPERIENCE</span>
              <h2 className="section-title" style={{ marginBottom: 14 }}>
                {OUTLET_INFO.city}
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
                Built around clean-room PPF bays, a dedicated car dismantle &amp; fixing rack,
                a 2-wheeler superbike paddock, and an on-site stock warehouse.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22, fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <MapPin size={18} color="#38bdf8" style={{ flexShrink: 0 }} />
                  <span>{OUTLET_INFO.address}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', paddingLeft: 28 }}>
                  {OUTLET_INFO.hours}
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('outlet')}
                >
                  Explore Studio Bays &amp; Pickup Zones
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp Studio</span>
                </a>
              </div>
            </div>

            <div className="grid-2" style={{ gap: 14 }}>
              <img
                src="./images/hero-ppf-1.jpg"
                alt="Torqx 4-Wheeler PPF Clean Bay"
                style={{ borderRadius: 12, height: 190, width: '100%', objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
              />
              <img
                src="./images/dismantle-bay.jpg"
                alt="Torqx Car Dismantle and Fixing Bay"
                style={{ borderRadius: 12, height: 190, width: '100%', objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
              />
              <img
                src="./images/bike-ppf.jpg"
                alt="Torqx 2-Wheeler Superbike PPF Bay"
                style={{ borderRadius: 12, height: 190, width: '100%', objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
              />
              <img
                src="./images/hero-ppf-2.jpg"
                alt="Torqx Edge Wrapping Precision"
                style={{ borderRadius: 12, height: 190, width: '100%', objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
              />
            </div>
          </div>

          <div className="grid-3">
            {OUTLET_INFO.reviews.map((rev) => (
              <div
                key={rev.name}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 22,
                }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p style={{ fontSize: '0.9rem', color: '#e2e8f0', marginBottom: 14 }}>
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{rev.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                  {rev.vehicle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
