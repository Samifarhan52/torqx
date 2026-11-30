import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/torqxData';

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi TORQX Team, I would like to inquire about 4W/2W PPF, Car Dismantle & Fixing, or Stock availability.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="floating-wa no-print"
      aria-label="Chat with TORQX on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>WhatsApp 9620116656</span>
    </a>
  );
}
