import React from 'react';
import { WHATSAPP_NUMBER } from '../data/torqxData';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi TORQX Team, I would like to inquire about Car/Bike PPF, Dismantle & Fixing, or Product Stock.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="floating-wa no-print"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp (+91 96201 16656)"
    >
      <WhatsAppIcon size={28} color="#ffffff" />
    </a>
  );
}
