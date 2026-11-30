import React from 'react';

export default function PageTransition({ active }) {
  return (
    <div
      className={`page-curtain ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <div className="page-curtain-inner">
        <div className="brand-mark" style={{ width: 52, height: 52, fontSize: '1.7rem' }}>
          TX
        </div>
        <span className="page-curtain-word">TORQX</span>
      </div>
    </div>
  );
}
