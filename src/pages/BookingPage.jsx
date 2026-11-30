import React, { useState } from 'react';
import {
  Truck,
  Building2,
  Car,
  Bike,
  Wrench,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import VehicleSketchCanvas from '../components/VehicleSketchCanvas';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SERVICES, WHATSAPP_DISPLAY } from '../data/torqxData';
import {
  generateId,
  formatAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const DISMANTLE_STATES = [
  {
    value: 'Already Opened / Dismantled',
    desc: 'Vehicle or panels are already opened—ready for PPF wrap & refixing.',
  },
  {
    value: 'Needs Full Dismantling & Refixing',
    desc: 'Vehicle is intact—Torqx team will dismantle bumpers/trims and refit.',
  },
  {
    value: 'Partial Dismantle Needed',
    desc: 'Only selected trims, handles, mirrors, or lights need opening.',
  },
  {
    value: 'No Dismantling Required',
    desc: 'Direct surface PPF, wash, or coating without opening panels.',
  },
];

export default function BookingPage({ preselectedService, bookingPreset, onBookingCreated }) {
  const [handoverMode, setHandoverMode] = useState('Doorstep Vehicle Pickup & Drop');
  const [vehicleType, setVehicleType] = useState(
    bookingPreset?.vehicleType || '4-Wheeler (Car / SUV)'
  );
  const [dismantleStatus, setDismantleStatus] = useState(
    bookingPreset?.dismantleStatus || 'Needs Full Dismantling & Refixing'
  );
  const [selectedServices, setSelectedServices] = useState(() =>
    preselectedService ? [preselectedService.title] : [SERVICES[0].title]
  );

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('10:00 AM – 12:00 PM');
  const [pickupAddress, setPickupAddress] = useState('');
  const [exactRequirements, setExactRequirements] = useState('');
  const [error, setError] = useState('');

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !vehicleModel.trim() || !exactRequirements.trim()) {
      setError('Please enter your Name, Phone, Vehicle Model, and Exact Requirements.');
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
      vehicleModel: vehicleModel.trim(),
      regNumber: regNumber.trim().toUpperCase(),
      dismantleStatus,
      services: selectedServices,
      exactRequirements: exactRequirements.trim(),
      date,
      timeSlot,
    };

    const msg = formatAppointmentWhatsAppMessage(booking);
    const waUrl = buildWhatsAppUrl(msg);
    onBookingCreated(booking, waUrl);
  };

  return (
    <section className="section" style={{ paddingTop: 38 }}>
      <div className="container">
        <Reveal>
          <div className="quote-layout">
            {/* Left Side: 3s Animated Car & Bike Pencil Sketch */}
            <VehicleSketchCanvas preferredType={vehicleType} />

            {/* Right Side: Clean Architectural Quote & Bay Form */}
            <form
              onSubmit={handleSubmit}
              className="quote-form-panel"
              style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    color: '#9e1b22',
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  GET IN TOUCH • CAR &amp; BIKE BAY
                </div>
                <h1 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}>
                  <span className="line-mask">
                    <span className="line-mask-inner" style={{ animationDelay: '0.1s' }}>
                      Book A Bay, Or Ask Us
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-mask-inner" style={{ animationDelay: '0.22s' }}>
                      Anything About Your Ride.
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
                    fontSize: '0.88rem',
                  }}
                >
                  <AlertCircle size={17} />
                  <span>{error}</span>
                </div>
              )}

              <div className="form-grid">
                <div>
                  <label className="form-label" htmlFor="bk-name">
                    Name *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    className="input-field"
                    placeholder="Your name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="bk-phone">
                    Phone / WhatsApp *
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

              {/* Vehicle Category */}
              <div>
                <label className="form-label">Vehicle Category *</label>
                <div className="option-cards">
                  {[
                    { val: '4-Wheeler (Car / SUV)', icon: <Car size={18} color="#9e1b22" /> },
                    { val: '2-Wheeler (Bike / Scooter)', icon: <Bike size={18} color="#9e1b22" /> },
                  ].map((v) => (
                    <button
                      key={v.val}
                      type="button"
                      className={`option-card ${vehicleType === v.val ? 'selected' : ''}`}
                      onClick={() => setVehicleType(v.val)}
                    >
                      {v.icon}
                      <span style={{ fontWeight: 700, fontSize: '0.86rem' }}>{v.val}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-grid">
                <div>
                  <label className="form-label" htmlFor="bk-model">
                    Car / Bike Model *
                  </label>
                  <input
                    id="bk-model"
                    type="text"
                    className="input-field"
                    placeholder="e.g. Creta / Ducati / Activa"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="bk-reg">
                    Reg Number (Optional)
                  </label>
                  <input
                    id="bk-reg"
                    type="text"
                    className="input-field"
                    placeholder="e.g. KA-01-MX-4090"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                  />
                </div>
              </div>

              {/* Handover Mode */}
              <div>
                <label className="form-label">Bring Vehicle or Pickup? *</label>
                <div className="option-cards">
                  {[
                    {
                      val: 'Doorstep Vehicle Pickup & Drop',
                      icon: <Truck size={18} color="#9e1b22" />,
                      sub: 'We pick up & drop back',
                    },
                    {
                      val: 'Customer Brings Vehicle to Studio',
                      icon: <Building2 size={18} color="#9e1b22" />,
                      sub: 'Drive directly to studio',
                    },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      className={`option-card ${handoverMode === opt.val ? 'selected' : ''}`}
                      onClick={() => setHandoverMode(opt.val)}
                    >
                      {opt.icon}
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{opt.val}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {opt.sub}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dismantle Status */}
              <div>
                <label className="form-label">
                  Vehicle Dismantle Status (Already Opened vs Needs Dismantle) *
                </label>
                <div className="option-cards">
                  {DISMANTLE_STATES.map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      className={`option-card ${dismantleStatus === st.value ? 'selected' : ''}`}
                      onClick={() => setDismantleStatus(st.value)}
                    >
                      <Wrench size={16} color="#9e1b22" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.83rem' }}>{st.value}</div>
                        <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                          {st.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <label className="form-label">Services Needed</label>
                <div className="pill-group">
                  {SERVICES.map((srv) => {
                    const active = selectedServices.includes(srv.title);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        className={`pill-btn ${active ? 'active' : ''}`}
                        onClick={() => toggleService(srv.title)}
                      >
                        {active && <CheckCircle2 size={12} style={{ display: 'inline', marginRight: 5 }} />}
                        {srv.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-grid">
                <div>
                  <label className="form-label" htmlFor="bk-date">
                    Preferred Date *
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
                    Time Slot *
                  </label>
                  <select
                    id="bk-slot"
                    className="select-field"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    <option>08:30 AM – 10:00 AM (Early Pickup)</option>
                    <option>10:00 AM – 12:00 PM</option>
                    <option>12:00 PM – 03:00 PM</option>
                    <option>03:00 PM – 06:00 PM</option>
                    <option>06:00 PM – 08:00 PM</option>
                  </select>
                </div>
              </div>

              {handoverMode === 'Doorstep Vehicle Pickup & Drop' && (
                <div>
                  <label className="form-label" htmlFor="bk-addr">
                    Pickup &amp; Drop Address *
                  </label>
                  <input
                    id="bk-addr"
                    type="text"
                    className="input-field"
                    placeholder="House/Flat No, Street, Area, Landmark, City"
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    required
                  />
                </div>
              )}

              <div>
                <label className="form-label" htmlFor="bk-exact">
                  Exact Requirements &amp; Dismantle Notes *
                </label>
                <textarea
                  id="bk-exact"
                  rows={3}
                  className="textarea-field"
                  placeholder="Model, what you need done, and whether panels are already opened..."
                  value={exactRequirements}
                  onChange={(e) => setExactRequirements(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                <WhatsAppIcon size={18} />
                <span>Send Enquiry &amp; Get Quote on WhatsApp</span>
              </button>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>WHATSAPP: {WHATSAPP_DISPLAY}</span>
                <span>HOURS: MON–SUN 9:30 AM – 8:30 PM</span>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
