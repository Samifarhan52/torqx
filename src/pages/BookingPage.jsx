import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import VehicleSketchCanvas from '../components/VehicleSketchCanvas';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SERVICES, WHATSAPP_DISPLAY } from '../data/torqxData';
import {
  generateId,
  formatAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const DISMANTLE_OPTIONS = [
  { value: 'Needs Full Dismantling & Refixing', label: 'NEEDS FULL DISMANTLE & FIX' },
  { value: 'Already Opened / Dismantled', label: 'ALREADY OPENED / DISMANTLED' },
  { value: 'Partial Dismantle Needed', label: 'PARTIAL DISMANTLE NEEDED' },
  { value: 'No Dismantling Required', label: 'NO DISMANTLE NEEDED' },
];

export default function BookingPage({ preselectedService, bookingPreset, onBookingCreated }) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState(
    bookingPreset?.vehicleType || '4-Wheeler (Car / SUV)'
  );
  const [handoverMode, setHandoverMode] = useState('Doorstep Vehicle Pickup & Drop');
  const [selectedService, setSelectedService] = useState(
    preselectedService?.title || SERVICES[0].title
  );
  const [dismantleStatus, setDismantleStatus] = useState(
    bookingPreset?.dismantleStatus || DISMANTLE_OPTIONS[0].value
  );
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('10:00 AM – 12:00 PM');
  const [pickupAddress, setPickupAddress] = useState('');
  const [exactRequirements, setExactRequirements] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !exactRequirements.trim()) {
      setError('Please enter your Name, Phone, and Vehicle Model / Requirements.');
      return;
    }
    if (handoverMode === 'Doorstep Vehicle Pickup & Drop' && !pickupAddress.trim()) {
      setError('Please enter your Pickup Address so our team can collect your vehicle.');
      return;
    }
    setError('');

    const booking = {
      id: generateId('APT'),
      kind: 'appointment',
      createdAt: new Date().toISOString(),
      createdAtLabel: new Date().toLocaleString('en-IN'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      handoverMode,
      pickupAddress: pickupAddress.trim(),
      vehicleType,
      vehicleModel: exactRequirements.trim().split('\n')[0].slice(0, 50),
      regNumber: '',
      dismantleStatus,
      services: [selectedService],
      exactRequirements: exactRequirements.trim(),
      date,
      timeSlot,
    };

    const msg = formatAppointmentWhatsAppMessage(booking);
    const waUrl = buildWhatsAppUrl(msg);
    onBookingCreated(booking, waUrl);
  };

  return (
    <section className="quote-full-section">
      <div className="quote-layout">
        {/* Left: Open-Roof Porsche & Bike 3s Animated Sketch */}
        <VehicleSketchCanvas preferredType={vehicleType} />

        {/* Right: Clean Minimalist Editorial Form */}
        <div className="quote-form-wrap">
          <form onSubmit={handleSubmit} className="quote-form-panel">
            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  color: 'var(--text-muted)',
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}
              >
                GET IN TOUCH
              </div>
              <h1
                className="section-title"
                style={{
                  fontSize: 'clamp(1.85rem, 3vw, 2.55rem)',
                  textTransform: 'none',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.08,
                }}
              >
                <span className="line-mask">
                  <span className="line-mask-inner" style={{ animationDelay: '0.08s' }}>
                    Book a bay, or ask us
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-mask-inner" style={{ animationDelay: '0.18s' }}>
                    anything about your ride.
                  </span>
                </span>
              </h1>
            </div>

            {error && (
              <div
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fca5a5',
                  color: '#991b1b',
                  padding: '10px 14px',
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.86rem',
                  marginBottom: 14,
                }}
              >
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label className="form-label" htmlFor="bk-name">
                  Name <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <input
                  id="bk-name"
                  type="text"
                  className="input-field"
                  placeholder="YOUR NAME"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label" htmlFor="bk-phone">
                  Phone <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  className="input-field"
                  placeholder="+91"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label className="form-label" htmlFor="bk-veh">
                  Vehicle <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <select
                  id="bk-veh"
                  className="select-field"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                >
                  <option value="4-Wheeler (Car / SUV)">CAR (4-WHEELER)</option>
                  <option value="2-Wheeler (Bike / Scooter)">BIKE / SCOOTER (2-WHEELER)</option>
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="bk-mode">
                  Handover Mode <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <select
                  id="bk-mode"
                  className="select-field"
                  value={handoverMode}
                  onChange={(e) => setHandoverMode(e.target.value)}
                >
                  <option value="Doorstep Vehicle Pickup & Drop">DOORSTEP VEHICLE PICKUP</option>
                  <option value="Customer Brings Vehicle to Studio">BRING VEHICLE TO STUDIO</option>
                </select>
              </div>
            </div>

            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label className="form-label" htmlFor="bk-srv">
                  Service <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <select
                  id="bk-srv"
                  className="select-field"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                >
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="bk-dismantle">
                  Dismantle Status <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <select
                  id="bk-dismantle"
                  className="select-field"
                  value={dismantleStatus}
                  onChange={(e) => setDismantleStatus(e.target.value)}
                >
                  {DISMANTLE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label className="form-label" htmlFor="bk-date">
                  Preferred Date
                </label>
                <input
                  id="bk-date"
                  type="date"
                  className="input-field"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label" htmlFor="bk-slot">
                  Time Slot
                </label>
                <select
                  id="bk-slot"
                  className="select-field"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                >
                  <option>08:30 AM – 10:00 AM</option>
                  <option>10:00 AM – 12:00 PM</option>
                  <option>12:00 PM – 03:00 PM</option>
                  <option>03:00 PM – 06:00 PM</option>
                  <option>06:00 PM – 08:00 PM</option>
                </select>
              </div>
            </div>

            {handoverMode === 'Doorstep Vehicle Pickup & Drop' && (
              <div style={{ marginBottom: 14 }}>
                <label className="form-label" htmlFor="bk-addr">
                  Pickup &amp; Drop Address <span style={{ color: '#9e1b22' }}>*</span>
                </label>
                <input
                  id="bk-addr"
                  type="text"
                  className="input-field"
                  placeholder="FLAT / STREET / AREA / CITY"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  required
                />
              </div>
            )}

            <div style={{ marginBottom: 18 }}>
              <label className="form-label" htmlFor="bk-exact">
                Car / Bike Model &amp; Exact Need <span style={{ color: '#9e1b22' }}>*</span>
              </label>
              <textarea
                id="bk-exact"
                rows={3}
                className="textarea-field"
                placeholder="MODEL, WHAT YOU NEED & IF PANELS ARE OPENED"
                value={exactRequirements}
                onChange={(e) => setExactRequirements(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginBottom: 16 }}
            >
              <WhatsAppIcon size={17} />
              <span>Send Enquiry</span>
            </button>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
                paddingTop: 12,
                borderTop: '1px solid var(--border-subtle)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.06em',
                color: 'var(--text-secondary)',
              }}
            >
              <span>
                <strong>WHATSAPP</strong> {WHATSAPP_DISPLAY}
              </span>
              <span>
                <strong>HOURS</strong> Mon to Sun • 9:30am to 8:30pm
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
