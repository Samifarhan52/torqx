import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  ChevronDown,
  CalendarCheck,
  MessageCircle,
} from 'lucide-react';
import { OUTLET_INFO, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/torqxData';

export default function OutletPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">LOCATE OUR FLAGSHIP STUDIO</span>
            <h1 className="section-title">{OUTLET_INFO.city}</h1>
            <p className="section-sub">
              Dedicated 4-Wheeler PPF Clean-Room, Car Dismantle &amp; Refixing Rack, 2-Wheeler
              Superbike Paddock, and Full PPF Stock Counter—all under one roof.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('book')}>
            <CalendarCheck size={16} />
            <span>Book Studio Visit or Pickup</span>
          </button>
        </div>

        {/* Address & Studio Bays */}
        <div className="grid-2" style={{ marginBottom: 42 }}>
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
              Studio Coordinates &amp; Contact Desk
            </h2>

            <div style={{ display: 'flex', gap: 10 }}>
              <MapPin size={19} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{OUTLET_INFO.address}</span>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Clock size={19} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{OUTLET_INFO.hours}</span>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <Phone size={19} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                Studio &amp; Pickup Hotline: <strong>{WHATSAPP_DISPLAY}</strong>
              </span>
            </div>

            <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 10 }}>
                Doorstep Pickup &amp; Drop Coverage Zones
              </h3>
              <div className="pill-group">
                {OUTLET_INFO.pickupZones.map((zone) => (
                  <span
                    key={zone}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border-subtle)',
                      padding: '5px 11px',
                      borderRadius: 999,
                      fontSize: '0.8rem',
                      color: '#cbd5e1',
                    }}
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 'auto' }}>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('book')}>
                Schedule Vehicle Pickup
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Location Pin</span>
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {OUTLET_INFO.bays.map((bay) => (
              <div
                key={bay.title}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 18,
                  display: 'flex',
                  gap: 12,
                }}
              >
                <CheckCircle2 size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 4 }}>
                    {bay.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{bay.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 26,
          }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: 18 }}>
            Frequently Asked Questions
          </h2>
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
                      textAlign: 'left',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 16px 14px',
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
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
  );
}
