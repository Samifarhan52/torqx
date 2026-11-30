import React from 'react';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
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
                <span className="brand-name">TORQX</span>
                <span className="brand-tag">PPF • Dismantle • Stock</span>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 320 }}>
              Precision 4-Wheeler &amp; 2-Wheeler Paint Protection Film studio, mechanical car
              dismantle &amp; fixing bay, doorstep vehicle pickup, and complete PPF stock supplier.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <button type="button" className="nav-link" style={{ textAlign: 'left', padding: '4px 0' }} onClick={() => onNavigate('services')}>
                4W &amp; 2W PPF Services
              </button>
              <button type="button" className="nav-link" style={{ textAlign: 'left', padding: '4px 0' }} onClick={() => onNavigate('shop')}>
                Shop PPF &amp; Fixing Stock
              </button>
              <button type="button" className="nav-link" style={{ textAlign: 'left', padding: '4px 0' }} onClick={() => onNavigate('book')}>
                Book Studio / Pickup Slot
              </button>
              <button type="button" className="nav-link" style={{ textAlign: 'left', padding: '4px 0' }} onClick={() => onNavigate('outlet')}>
                Locate Our Studio
              </button>
              <button type="button" className="nav-link" style={{ textAlign: 'left', padding: '4px 0' }} onClick={() => onNavigate('orders')}>
                Order &amp; Booking Receipts
              </button>
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Specialties</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <li>8-Mil Gloss &amp; Stealth PPF</li>
              <li>Car Dismantle &amp; Torque Refix</li>
              <li>Superbike &amp; Scooter PPF</li>
              <li>Already-Opened Vehicle Wraps</li>
              <li>Doorstep Pickup &amp; Drop</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Studio &amp; WhatsApp Desk</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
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
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            color: 'var(--text-muted)',
            fontSize: '0.82rem',
          }}
        >
          <span>© {new Date().getFullYear()} TORQX Automotive Detailing &amp; PPF Hub. All rights reserved.</span>
          <span>Orders &amp; Appointments Dispatch: {WHATSAPP_DISPLAY}</span>
        </div>
      </div>
    </footer>
  );
}
