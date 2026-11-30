import React, { useEffect, useState } from 'react';
import {
  Phone,
  ShoppingCart,
  CalendarCheck,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/torqxData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'shop', label: 'PPF Stock' },
  { id: 'book', label: 'Get A Quote' },
  { id: 'outlet', label: 'Studio Info' },
  { id: 'orders', label: 'Receipts' },
];

export default function Navbar({ currentPage, onNavigate, cartCount, onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <div className={`site-header-fixed ${scrolled ? 'is-scrolled' : ''} no-print`}>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-links">
            <span className="topbar-item">
              <MapPin size={13} color="#ef4444" />
              Car &amp; Bike PPF Studio • Doorstep Vehicle Pickup Available
            </span>
            <span className="topbar-item">
              <Phone size={13} color="#ef4444" />
              Studio &amp; Order Desk: <strong>{WHATSAPP_DISPLAY}</strong>
            </span>
          </div>
          <div className="topbar-links">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="topbar-item"
              style={{ color: '#4ade80', fontWeight: 600 }}
            >
              <WhatsAppIcon size={13} />
              WhatsApp Direct ({WHATSAPP_DISPLAY})
            </a>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <div
            className="brand-logo"
            onClick={() => handleNav('home')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNav('home')}
          >
            <div className="brand-mark">TX</div>
            <div className="brand-text-wrap">
              <span className="brand-name">TORQX</span>
              <span className="brand-tag">PPF • DISMANTLE • STOCK</span>
            </div>
          </div>

          <nav className="nav-links" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cart-trigger"
              onClick={onOpenCart}
              aria-label="Open Cart"
            >
              <ShoppingCart size={16} color="#9e1b22" />
              <span>Cart</span>
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleNav('book')}
            >
              <CalendarCheck size={15} />
              <span>Get A Quote</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-nav-drawer">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '10px 12px' }}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>
    </div>
  );
}
