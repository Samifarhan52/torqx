import React from 'react';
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
  const [openFaq, setOpenFaq] = React.useState(0);
  const featuredServices = SERVICES.slice(0, 3);
  const featuredStock = STOCK_ITEMS.slice(0, 4);

  return (
    <div>
      <HeroSection onNavigate={onNavigate} />

      {/* 1. Simple "What Would You Like To Do?" Customer Guide */}
      <section className="section" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div style={{ marginBottom: 26 }}>
            <span className="eyebrow">START HERE • SIMPLE &amp; FAST</span>
            <h2 className="section-title">What Can We Help You With Today?</h2>
            <p className="section-sub">
              Pick one of the two options below—whether you want us to work on your car/bike or you
              want to buy PPF rolls and parts.
            </p>
          </div>

          <div className="grid-2">
            <div
              className="card"
              style={{
                padding: 26,
                borderColor: 'rgba(56, 189, 248, 0.35)',
                background: 'linear-gradient(145deg, rgba(14,165,233,0.12), rgba(13,19,30,0.95))',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div className="trust-icon">
                  <CalendarCheck size={20} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#38bdf8' }}>
                  OPTION 01 • VEHICLE SERVICE
                </span>
              </div>
              <h3 className="card-title" style={{ fontSize: '1.65rem', marginBottom: 8 }}>
                Book Car or Bike Service
              </h3>
              <p className="card-desc" style={{ marginBottom: 18 }}>
                Need PPF protection, bumper/panel dismantling, or fixing loose parts? Bring your
                vehicle or book home pickup—and tell us if it is already opened or needs dismantling.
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

            <div
              className="card"
              style={{
                padding: 26,
                background: 'linear-gradient(145deg, rgba(30,41,59,0.5), rgba(13,19,30,0.95))',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div className="trust-icon">
                  <ShoppingBag size={20} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#38bdf8' }}>
                  OPTION 02 • BUY SUPPLIES
                </span>
              </div>
              <h3 className="card-title" style={{ fontSize: '1.65rem', marginBottom: 8 }}>
                Buy Car &amp; Bike PPF Stock
              </h3>
              <p className="card-desc" style={{ marginBottom: 18 }}>
                Looking to buy PPF rolls, bike tank kits, bumper clips, pry tools, or care sprays?
                Add items to your cart, get an instant receipt, and confirm on WhatsApp.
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

      {/* 2. How Torqx Works (3 Easy Steps) */}
      <section
        className="section"
        style={{
          background: 'rgba(10, 14, 22, 0.78)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">HOW IT WORKS</span>
              <h2 className="section-title">Easy 3-Step Process</h2>
              <p className="section-sub">
                No confusing steps. Here is exactly what happens from the moment you book.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {[
              {
                step: 'STEP 01',
                icon: <Truck size={20} color="#38bdf8" />,
                title: 'Tell Us Your Exact Need',
                desc: 'Choose Car or Bike, select whether you will bring it or want doorstep pickup, and mention if panels are already opened or need dismantling.',
              },
              {
                step: 'STEP 02',
                icon: <Wrench size={20} color="#38bdf8" />,
                title: 'Precision PPF & Clean Refixing',
                desc: 'Our technicians apply self-healing PPF in a dust-free bay, replace broken clips if needed, and fix every bumper and trim back tightly.',
              },
              {
                step: 'STEP 03',
                icon: <MessageCircle size={20} color="#25d366" />,
                title: 'Instant Receipt & WhatsApp Updates',
                desc: `Every booking or stock order creates an official receipt immediately and sends your details straight to WhatsApp ${WHATSAPP_DISPLAY}.`,
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#38bdf8', fontWeight: 700 }}>
                    {item.step}
                  </span>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.38rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Services */}
      <section className="section">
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
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
                    {srv.category} • {srv.duration}
                  </div>
                  <h3 className="card-title">{srv.title}</h3>
                  <p className="card-desc">{srv.desc}</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {srv.highlights.map((h) => (
                      <li
                        key={h}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: '#cbd5e1' }}
                      >
                        <CheckCircle2 size={14} color="#22c55e" style={{ flexShrink: 0 }} />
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

      {/* 4. Popular PPF & Fixing Stock */}
      <section
        className="section"
        style={{
          background: 'rgba(10, 14, 22, 0.72)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">PPF &amp; PARTS STORE</span>
              <h2 className="section-title">Order Car &amp; Bike Stock Online</h2>
              <p className="section-sub">
                Add items to your cart, checkout with your official receipt, and confirm directly on
                WhatsApp.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('shop')}
            >
              <span>Shop All {STOCK_ITEMS.length} Items</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            {featuredStock.map((item) => (
              <article key={item.id} className="card">
                <div className="card-media" style={{ height: 170 }}>
                  <img src={item.image} alt={item.name} />
                  <span className="card-tag">{item.vehicleType}</span>
                </div>
                <div className="card-body">
                  <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: '#22c55e' }}>
                    {item.stock}
                  </div>
                  <h3 className="card-title" style={{ fontSize: '1.15rem' }}>
                    {item.name}
                  </h3>
                  <p className="card-desc" style={{ fontSize: '0.84rem' }}>
                    {item.unit}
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
              <span>Ask Us on WhatsApp</span>
            </a>
          </div>

          <div className="grid-3" style={{ marginBottom: 38 }}>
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
                    <Star key={idx} size={15} fill="#38bdf8" color="#38bdf8" />
                  ))}
                </div>
                <p style={{ fontSize: '0.92rem', color: '#e2e8f0', marginBottom: 14 }}>
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{rev.name}</div>
                <div style={{ fontSize: '0.78rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                  {rev.vehicle}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 24,
            }}
          >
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
                      background: 'rgba(255,255,255,0.02)',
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
