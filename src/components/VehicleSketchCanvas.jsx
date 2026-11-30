import React, { useEffect, useState } from 'react';

export default function VehicleSketchCanvas({ preferredType }) {
  const [mode, setMode] = useState(() =>
    preferredType && preferredType.includes('2-Wheeler') ? 'bike' : 'car'
  );
  const [animCycle, setAnimCycle] = useState(0);

  useEffect(() => {
    if (!preferredType) return;
    const next = preferredType.includes('2-Wheeler') ? 'bike' : 'car';
    setMode(next);
    setAnimCycle((c) => c + 1);
  }, [preferredType]);

  // Cycle smoothly between Car (4W) and Bike (2W) sketch every 4.5s (3s draw + 1.5s hold)
  useEffect(() => {
    const timer = setInterval(() => {
      setMode((prev) => (prev === 'car' ? 'bike' : 'car'));
      setAnimCycle((c) => c + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const src = mode === 'car' ? './images/car-sketch.jpg' : './images/bike-sketch.jpg';
  const alt =
    mode === 'car'
      ? 'Architectural pencil sketch of a car receiving PPF installation'
      : 'Architectural pencil sketch of a superbike receiving PPF installation';

  return (
    <div className="sketch-panel">
      <div className="sketch-top-meta">
        <span>TORQX TECHNICAL STUDIO</span>
        <div className="sketch-switch">
          <button
            type="button"
            className={`sketch-tab ${mode === 'car' ? 'active' : ''}`}
            onClick={() => {
              setMode('car');
              setAnimCycle((c) => c + 1);
            }}
          >
            01. CAR (4W)
          </button>
          <button
            type="button"
            className={`sketch-tab ${mode === 'bike' ? 'active' : ''}`}
            onClick={() => {
              setMode('bike');
              setAnimCycle((c) => c + 1);
            }}
          >
            02. BIKE (2W)
          </button>
        </div>
      </div>

      <div className="sketch-canvas-box">
        <div key={`${mode}-${animCycle}`} className="sketch-stage">
          {/* Stage 1 (0s - 1.5s): Faint pencil outline sweep */}
          <img src={src} alt="" aria-hidden="true" className="sketch-layer-light" />
          {/* Stage 2 (0.9s - 3.0s): Full crisp ink & shading detail pass */}
          <img src={src} alt={alt} className="sketch-layer-full" />
        </div>
      </div>

      <div className="sketch-footer-meta">
        <span>TORQX STUDIO • 4W &amp; 2W PROTECTION</span>
        <span style={{ color: '#9e1b22', fontWeight: 700 }}>
          {mode === 'car' ? '4-WHEELER PPF & DISMANTLE' : '2-WHEELER TANK & FAIRING PPF'}
        </span>
      </div>
    </div>
  );
}
