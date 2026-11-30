import React, { useEffect, useState } from 'react';
import carSketchData from '../data/carSketch.json';
import bikeSketchData from '../data/bikeSketch.json';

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

  // 4s live drawing + 3.5s active working hold before switching between Car & Bike
  useEffect(() => {
    const timer = setInterval(() => {
      setMode((prev) => (prev === 'car' ? 'bike' : 'car'));
      setAnimCycle((c) => c + 1);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const isCar = mode === 'car';
  const data = isCar ? carSketchData : bikeSketchData;
  const imgSrc = isCar ? './images/car-sketch.jpg' : './images/bike-sketch.jpg';
  const total = data.paths.length;

  // Coordinates of the technician's working squeegee/spray zone in each illustration
  const workZone = isCar
    ? { handX: 545, handY: 185, mistX: 525, mistY: 206, wipePath: 'M485,175 Q515,195 545,180' }
    : { handX: 325, handY: 158, mistX: 345, mistY: 145, wipePath: 'M325,148 Q358,136 392,155' };

  return (
    <div className="sketch-panel">
      <div className="sketch-top-meta">
        <span>TORQX TECHNICAL STUDIO</span>
        <div className="sketch-switch">
          <button
            type="button"
            className={`sketch-tab ${isCar ? 'active' : ''}`}
            onClick={() => {
              setMode('car');
              setAnimCycle((c) => c + 1);
            }}
          >
            01. PORSCHE (4W)
          </button>
          <button
            type="button"
            className={`sketch-tab ${!isCar ? 'active' : ''}`}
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
          {/* Soft graphite shading fades in gently after live strokes finish (2.8s -> 4.0s) */}
          <img
            src={imgSrc}
            alt={isCar ? 'Open-roof Porsche PPF sketch' : 'Superbike PPF sketch'}
            className="sketch-shading-underlay"
          />

          {/* Live 4-second Stroke-by-Stroke Vector Sketch + Active Technician Motion */}
          <svg
            viewBox={`0 0 ${data.width} ${data.height}`}
            preserveAspectRatio="xMidYMid meet"
            className="sketch-live-svg"
            aria-label={
              isCar
                ? 'Live drawing sketch of technician working on open-roof Porsche PPF'
                : 'Live drawing sketch of technician working on superbike PPF'
            }
          >
            <g fill="none" stroke="#18181b" strokeLinecap="round" strokeLinejoin="round">
              {data.paths.map((p, idx) => {
                // Spread stroke start times cleanly across 0s -> 2.9s so drawing finishes at ~3.6s
                const delay = ((idx / total) * 2.9).toFixed(3);
                return (
                  <path
                    key={idx}
                    d={p.d}
                    pathLength="1"
                    strokeWidth={p.w}
                    className="sketch-stroke"
                    style={{ animationDelay: `${delay}s` }}
                  />
                );
              })}
            </g>

            {/* Active Working Technician Squeegee + PPF Spray Mist Motion (starts at 3.2s) */}
            <g className="tech-work-motion">
              <path
                d={workZone.wipePath}
                fill="none"
                stroke="#9e1b22"
                strokeWidth="3"
                strokeLinecap="round"
                className="squeegee-glide"
              />
              <circle cx={workZone.mistX} cy={workZone.mistY} r="3" fill="#9e1b22" className="spray-dot s1" />
              <circle cx={workZone.mistX - 10} cy={workZone.mistY - 8} r="2.2" fill="#9e1b22" className="spray-dot s2" />
              <circle cx={workZone.mistX + 8} cy={workZone.mistY - 12} r="2" fill="#9e1b22" className="spray-dot s3" />
              <circle
                cx={workZone.handX}
                cy={workZone.handY}
                r="14"
                fill="none"
                stroke="#9e1b22"
                strokeWidth="1.2"
                className="work-pulse-ring"
              />
            </g>
          </svg>
        </div>
      </div>

      <div className="sketch-footer-meta">
        <span>TORQX STUDIO • 4W &amp; 2W PROTECTION</span>
        <span style={{ color: '#9e1b22', fontWeight: 700 }}>
          {isCar ? 'OPEN-ROOF PORSCHE PPF & DISMANTLE' : 'SUPERBIKE TANK & FAIRING PPF'}
        </span>
      </div>
    </div>
  );
}
