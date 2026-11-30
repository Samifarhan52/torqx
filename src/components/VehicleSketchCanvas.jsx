import React, { useEffect, useState } from 'react';

export default function VehicleSketchCanvas({ preferredType }) {
  const [mode, setMode] = useState(() =>
    preferredType && preferredType.includes('2-Wheeler') ? 'bike' : 'car'
  );
  const [animCycle, setAnimCycle] = useState(0);

  // Sync if user clicks Car or Bike in the form
  useEffect(() => {
    if (!preferredType) return;
    const next = preferredType.includes('2-Wheeler') ? 'bike' : 'car';
    setMode(next);
    setAnimCycle((c) => c + 1);
  }, [preferredType]);

  // Alternate Car & Bike sketch every 3.5 seconds (3s draw + brief hold)
  useEffect(() => {
    const timer = setInterval(() => {
      setMode((prev) => (prev === 'car' ? 'bike' : 'car'));
      setAnimCycle((c) => c + 1);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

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
        {mode === 'car' ? (
          <svg
            key={`car-${animCycle}`}
            viewBox="0 0 760 440"
            className="sketch-svg"
            aria-label="Animated technical sketch of a car receiving PPF installation"
          >
            {/* Subtle drafting grid lines */}
            <g className="sketch-grid" stroke="#d6d3cd" strokeWidth="0.7" fill="none">
              <line x1="20" y1="355" x2="740" y2="355" />
              <line x1="60" y1="365" x2="700" y2="365" />
            </g>

            {/* Sports Coupe Body Outline */}
            <g
              className="sketch-paths"
              fill="none"
              stroke="#1f2937"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Main lower silhouette & front bumper */}
              <path
                d="M 55 288 C 46 268, 52 240, 74 224 C 115 194, 180 176, 255 168 L 352 104 C 405 90, 495 92, 560 112 L 668 158 C 696 172, 708 202, 705 245 L 698 286 L 656 292"
                strokeWidth="2.4"
              />
              {/* Side skirt & wheel arch cutouts */}
              <path
                d="M 55 288 L 116 294 C 122 232, 224 232, 230 296 L 490 296 C 496 232, 598 232, 604 294 L 656 292"
                strokeWidth="2.2"
              />
              {/* Hood creases & front grille */}
              <path d="M 92 216 C 170 202, 240 190, 295 174" strokeWidth="1.4" />
              <path d="M 145 196 C 215 184, 275 172, 325 156" strokeWidth="1.2" />
              {/* Twin sport grille */}
              <path d="M 78 240 L 116 234 L 112 260 L 74 264 Z" strokeWidth="1.6" />
              <path d="M 124 233 L 154 228 L 148 256 L 120 259 Z" strokeWidth="1.6" />
              {/* Headlight housing + DRL */}
              <path d="M 164 218 L 222 204 L 210 226 L 160 232 Z" strokeWidth="1.8" />
              <path d="M 168 224 L 212 212" stroke="#9e1b22" strokeWidth="1.6" />
              {/* Lower air intake */}
              <path d="M 88 274 L 188 266 L 178 286 L 82 288 Z" strokeWidth="1.4" />

              {/* Greenhouse windows & A/B/C pillars */}
              <path
                d="M 278 166 L 362 114 C 415 104, 488 106, 545 122 L 585 158 L 278 166 Z"
                strokeWidth="1.8"
              />
              <path d="M 432 108 L 424 162" strokeWidth="1.6" />
              {/* Side mirror */}
              <path d="M 332 162 L 352 150 L 368 158 L 350 170 Z" strokeWidth="1.6" />
              {/* Door cutlines & handle */}
              <path d="M 294 176 C 288 214, 290 254, 298 292" strokeWidth="1.4" />
              <path d="M 488 164 C 492 204, 490 250, 480 292" strokeWidth="1.4" />
              <path d="M 310 218 L 468 202" strokeWidth="1.2" />
              <path d="M 432 184 L 462 182" strokeWidth="2" />

              {/* Front Wheel & Alloy Spokes */}
              <circle cx="173" cy="296" r="56" strokeWidth="2.6" />
              <circle cx="173" cy="296" r="42" strokeWidth="1.6" />
              <circle cx="173" cy="296" r="11" strokeWidth="1.6" />
              <path d="M 173 254 L 173 338 M 131 296 L 215 296 M 143 266 L 203 326 M 203 266 L 143 326" strokeWidth="1.3" />

              {/* Rear Wheel & Alloy Spokes */}
              <circle cx="550" cy="296" r="54" strokeWidth="2.6" />
              <circle cx="550" cy="296" r="40" strokeWidth="1.6" />
              <circle cx="550" cy="296" r="10" strokeWidth="1.6" />
              <path d="M 550 256 L 550 336 M 510 296 L 590 296 M 522 268 L 578 324 M 578 268 L 522 324" strokeWidth="1.3" />

              {/* Detailer Hand + PPF Spray / Squeegee Motion */}
              <path
                d="M 424 214 L 444 198 L 456 210 L 436 226 Z"
                stroke="#9e1b22"
                strokeWidth="2"
              />
              <path
                d="M 444 222 C 458 242, 466 266, 468 296"
                stroke="#9e1b22"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <path d="M 398 204 C 408 194, 420 198, 424 212" strokeWidth="1.6" />
            </g>
          </svg>
        ) : (
          <svg
            key={`bike-${animCycle}`}
            viewBox="0 0 760 440"
            className="sketch-svg"
            aria-label="Animated technical sketch of a superbike receiving PPF protection"
          >
            {/* Subtle ground drafting lines */}
            <g className="sketch-grid" stroke="#d6d3cd" strokeWidth="0.7" fill="none">
              <line x1="40" y1="362" x2="720" y2="362" />
              <line x1="90" y1="372" x2="670" y2="372" />
            </g>

            <g
              className="sketch-paths"
              fill="none"
              stroke="#1f2937"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Front Wheel, Tire & Disc */}
              <circle cx="182" cy="292" r="64" strokeWidth="2.8" />
              <circle cx="182" cy="292" r="46" strokeWidth="1.6" />
              <circle cx="182" cy="292" r="24" strokeWidth="1.3" />
              <circle cx="182" cy="292" r="9" strokeWidth="1.8" />
              <path d="M 182 246 L 182 338 M 136 292 L 228 292 M 149 259 L 215 325 M 215 259 L 149 325" strokeWidth="1.3" />

              {/* Rear Wheel, Tire & Swingarm */}
              <circle cx="578" cy="292" r="64" strokeWidth="2.8" />
              <circle cx="578" cy="292" r="46" strokeWidth="1.6" />
              <circle cx="578" cy="292" r="22" strokeWidth="1.3" />
              <circle cx="578" cy="292" r="10" strokeWidth="1.8" />
              <path d="M 578 246 L 578 338 M 532 292 L 624 292 M 545 259 L 611 325 M 611 259 L 545 325" strokeWidth="1.3" />

              {/* USD Front Forks & Fender */}
              <path d="M 182 292 L 252 136" strokeWidth="2.6" />
              <path d="M 196 292 L 264 142" strokeWidth="2.2" />
              <path d="M 134 252 C 154 228, 198 224, 224 244" strokeWidth="1.8" />

              {/* Superbike Nose Fairing, Windscreen & Headlamp */}
              <path
                d="M 146 212 C 166 170, 212 142, 260 128 L 284 96 C 266 112, 240 124, 216 134"
                strokeWidth="2.4"
              />
              <path d="M 156 204 L 198 188 L 190 212 Z" stroke="#9e1b22" strokeWidth="1.8" />

              {/* Sculpted Fuel Tank (Highlighted for PPF) */}
              <path
                d="M 256 144 C 296 116, 376 116, 424 152 C 414 178, 382 192, 336 190 L 266 178 Z"
                strokeWidth="2.5"
              />
              <path d="M 284 142 C 324 132, 372 138, 404 158" stroke="#9e1b22" strokeWidth="1.7" />

              {/* Rider Seat, Subframe & Sharp Tail Cowl */}
              <path
                d="M 424 152 C 454 170, 496 168, 534 144 L 624 114 L 598 158 L 494 198 L 420 198"
                strokeWidth="2.3"
              />

              {/* Side Fairing, Belly Pan & Engine Cutouts */}
              <path
                d="M 206 216 C 236 194, 294 192, 344 218 L 368 292 L 272 294 L 222 252 Z"
                strokeWidth="2"
              />
              <path d="M 254 226 L 326 238 L 316 266 L 246 254 Z" strokeWidth="1.3" />

              {/* Swingarm & Exhaust */}
              <path d="M 382 276 L 578 292 L 568 274 L 392 254 Z" strokeWidth="2.1" />
              <path d="M 370 296 L 516 286 L 542 254 L 516 248 L 478 272" strokeWidth="2" />

              {/* Clip-on Handlebar */}
              <path d="M 262 128 L 296 138" strokeWidth="2.4" />
            </g>
          </svg>
        )}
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
