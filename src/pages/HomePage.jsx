import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ShoppingBag,
  Wrench,
  Truck,
  CheckCircle2,
  Star,
  Plus,
  MessageCircle,
  ChevronDown,
  Car,
  Bike,
  Package,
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
  const [openFaq, setOpenFaq] = useState(0);
  const [stockTab, setStockTab] = useState('Car (4-Wheeler)');

  const featuredServices = SERVICES.slice(0, 3);
  const filteredHomeStock = STOCK_ITEMS.filter(
    (item) => item.vehicleType === stockTab
  ).slice(0, 4);

  return (
    <div>
      <HeroSection onNavigate={onNavigate} />

      {/* 1. Simple "What Can We Help You With?" Customer Guide */}
      <section className="section" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div style={{ marginBottom: 24 }}>
            <span className="eyebrow">START HERE • SIMPLE &amp; FAST</span>
            <h2 className="section-title">What Can We Help You With Today?</h2>
            <p className="section-sub">
              Choose whether you want us to service your car/bike or you want to buy PPF rolls and
              fixing supplies.
            </p>
          </div>

          <div className="grid-2">
            <div
              className="card"
              style={{
                padding: 24,
                borderColor: 'rgba(2, 132, 199, 0.35)',
                background: 'linear-gradient(145deg, #f0f9ff, #ffffff)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div className="trust-icon">
                  <CalendarCheck size={20} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#0284c7', fontWeight: 700 }}>
                  OPTION 01 • VEHICLE SERVICE
                </span>
              </div>
              <h3 className="card-title" style={{ fontSize: '1.55rem', marginBottom: 8 }}>
                Book Car or Bike Service
              </h3>
              <p className="card-desc" style={{ marginBottom: 16 }}>
                Need PPF scratch armor, bumper dismantling, or fixing loose trims? Bring your vehicle
                or book doorstep pickup—and tell us if it is already opened or needs dismantling.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: 'fit-content' }}
                onClick={() => onNavigate('book')}
              >
                <span>Book Appointment / Pickup</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div className="trust-icon">
                  <ShoppingBag size={20} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#0284c7', fontWeight: 700 }}>
                  OPTION 02 • BUY SUPPLIES
                </span>
              </div>
              <h3 className="card-title" style={{ fontSize: '1.55rem', marginBottom: 8 }}>
                Buy Car &amp; Bike PPF Stock
              </h3>
              <p className="card-desc" style={{ marginBottom: 16 }}>
                Want to buy PPF rolls, bike tank kits, bumper clips, pry tools, or care sprays?
                Identify what your vehicle needs below, add to cart, and get your receipt instantly.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: 'fit-content' }}
                onClick={() => onNavigate('shop')}
              >
                <span>Browse All {STOCK_ITEMS.length} Products</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Car vs Bike Stock Finder */}
      <section
        className="section"
        style={{
          background: '#ffffff',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">FIND WHAT YOUR VEHICLE NEEDS</span>
              <h2 className="section-title">Available Stock for Your Car or Bike</h2>
              <p className="section-sub">
                Select your vehicle type below to clearly see what products are in stock and what
                each item is needed for.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('shop')}
            >
              <span>View Full Store ({STOCK_ITEMS.length})</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="pill-group" style={{ marginBottom: 24 }}>
            <button
              type="button"
              className={`pill-btn ${stockTab === 'Car (4-Wheeler)' ? 'active' : ''}`}
              onClick={() => setStockTab('Car (4-Wheeler)')}
            >
              <Car size={15} style={{ display: 'inline', marginRight: 6 }} />
              For Car / SUV (4-Wheeler)
            </button>
            <button
              type="button"
              className={`pill-btn ${stockTab === 'Bike (2-Wheeler)' ? 'active' : ''}`}
              onClick={() => setStockTab('Bike (2-Wheeler)')}
            >
              <Bike size={15} style={{ display: 'inline', marginRight: 6 }} />
              For Bike / Scooter (2-Wheeler)
            </button>
            <button
              type="button"
              className={`pill-btn ${stockTab === 'Tools & Care' ? 'active' : ''}`}
              onClick={() => setStockTab('Tools & Care')}
            >
              <Package size={15} style={{ display: 'inline', marginRight: 6 }} />
              Install Tools &amp; Care
            </button>
          </div>

          <div className="grid-4">
            {filteredHomeStock.map((item) => (
              <article key={item.id} className="card">
                <div className="card-media" style={{ height: 165 }}>
                  <img src={item.image} alt={item.name} />
                  <span className="card-tag">{item.category}</span>
                </div>
                <div className="card-body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.73rem',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <span style={{ color: '#16a34a', fontWeight: 700 }}>
                      ● {item.stockCount || item.stock}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{item.sku}</span>
                  </div>

                  <h3 className="card-title" style={{ fontSize: '1.18rem' }}>
                    {item.name}
                  </h3>

                  <div className="needed-badge">{item.neededFor}</div>

                  <p className="card-desc" style={{ fontSize: '0.84rem' }}>
                    Pack: {item.unit}
                  </p>

                  <div className="price-row">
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

      {/* 3. How Torqx Works (3 Easy Steps) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">HOW IT WORKS</span>
              <h2 className="section-title">Easy 3-Step Process</h2>
              <p className="section-sub">
                Clear and transparent from booking to completion.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {[
              {
                step: 'STEP 01',
                icon: <Truck size={20} color="#0284c7" />,
                title: 'Tell Us Your Exact Need',
                desc: 'Pick Car or Bike, choose studio drop-off or home pickup, and tell us if panels are already opened or need dismantling.',
              },
              {
                step: 'STEP 02',
                icon: <Wrench size={20} color="#0284c7" />,
                title: 'Precision PPF & Clean Refixing',
                desc: 'Our technicians install self-healing PPF in a dust-free bay, replace broken clips if needed, and fix everything back tightly.',
              },
              {
                step: 'STEP 03',
                icon: <MessageCircle size={20} color="#16a34a" />,
                title: 'Official Receipt & WhatsApp Updates',
                desc: `Every booking or product order creates a printable receipt immediately and sends details straight to WhatsApp ${WHATSAPP_DISPLAY}.`,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="card"
                style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#0284c7', fontWeight: 700 }}>
                    {item.step}
                  </span>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.38rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Services */}
      <section
        className="section"
        style={{
          background: '#ffffff',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">OUR SERVICES</span>
              <h2 className="section-title">Popular Car &amp; Bike Services</h2>
              <p className="section-sub">
                Clear packages for paint protection, car dismantling &amp; fixing, and ceramic shine.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('services')}
            >
              <span>See All {SERVICES.length} Services</span>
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
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#0284c7', fontWeight: 600 }}>
                    {srv.category} • {srv.duration}
                  </div>
                  <h3 className="card-title">{srv.title}</h3>
                  <p className="card-desc">{srv.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: '#334155' }}
                      >
                        <CheckCircle2 size={14} color="#16a34a" style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="price-row">
                    <div>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block' }}>
                        Starts from
                      </span>
                      <span className="price-tag">{formatINR(srv.price)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onBookService(srv)}
                    >
                      Book Service
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews + Common Questions */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">CUSTOMER TRUST &amp; ANSWERS</span>
              <h2 className="section-title">What Customers Say &amp; Quick FAQs</h2>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="grid-3" style={{ marginBottom: 32 }}>
            {OUTLET_INFO.reviews.map((rev) => (
              <div key={rev.name} className="card" style={{ padding: 22 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#0284c7" color="#0284c7" />
                  ))}
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: 14 }}>
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{rev.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#0284c7', fontFamily: 'var(--font-mono)' }}>
                  {rev.vehicle}
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 14 }}>
              Common Questions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {OUTLET_INFO.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    style={{
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      background: '#f8fafc',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        padding: '14px 16px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        textAlign: 'left',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        color: 'var(--text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 16px 14px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
