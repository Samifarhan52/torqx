import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { STUDIO_ADDRESS, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/torqxData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: 14 }}>
              <div className="brand-mark">TX</div>
              <div className="brand-text-wrap">
                <span className="brand-name" style={{ color: '#ffffff' }}>TORQX</span>
                <span className="brand-tag" style={{ color: '#38bdf8' }}>PPF • Dismantle • Stock</span>
              </div>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: 320 }}>
              Car &amp; Bike Paint Protection Film (PPF) studio, car dismantle &amp; fixing bay,
              doorstep pickup, and complete PPF &amp; parts stock store.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 12, fontSize: '1.2rem' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.9rem' }}>
              {[
                { id: 'services', label: 'Car & Bike Services' },
                { id: 'shop', label: 'Shop PPF & Fixing Stock' },
                { id: 'book', label: 'Book Studio / Pickup Slot' },
                { id: 'outlet', label: 'Studio & Pickup Info' },
                { id: 'orders', label: 'Order & Booking Receipts' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  className="nav-link"
                  style={{ textAlign: 'left', padding: '4px 0', color: '#cbd5e1' }}
                  onClick={() => onNavigate(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 12, fontSize: '1.2rem' }}>
              What We Do
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, color: '#cbd5e1', fontSize: '0.9rem' }}>
              <li>Car Full Body Gloss &amp; Matte PPF</li>
              <li>Car Dismantle &amp; Clean Refixing</li>
              <li>Bike &amp; Scooter Tank / Fairing PPF</li>
              <li>Already-Opened Vehicle Wrapping</li>
              <li>Doorstep Pickup &amp; Delivery</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: '#ffffff', marginBottom: 12, fontSize: '1.2rem' }}>
              WhatsApp &amp; Studio Desk
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: '#cbd5e1', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <MapPin size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{STUDIO_ADDRESS}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={15} color="#38bdf8" />
                <span>{WHATSAPP_DISPLAY}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={15} color="#38bdf8" />
                <span>9:30 AM – 8:30 PM (Daily)</span>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ marginTop: 6, width: 'fit-content' }}
              >
                <WhatsAppIcon size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            color: '#94a3b8',
            fontSize: '0.82rem',
          }}
        >
          <span>© {new Date().getFullYear()} TORQX Automotive Studio. All rights reserved.</span>
          <span>Orders &amp; Appointments Dispatch: {WHATSAPP_DISPLAY}</span>
        </div>
      </div>
    </footer>
  );
}
