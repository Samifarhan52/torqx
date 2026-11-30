import React, { useState } from 'react';
import {
  Truck,
  Building2,
  Car,
  Bike,
  Wrench,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SERVICES, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../data/torqxData';
import {
  generateId,
  formatAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const DISMANTLE_STATES = [
  {
    value: 'Already Opened / Dismantled',
    desc: 'Vehicle or panels are already opened—ready for PPF wrap & precision refixing.',
  },
  {
    value: 'Needs Full Dismantling & Refixing',
    desc: 'Vehicle is intact—Torqx team will dismantle bumpers/trims/lights and refit cleanly.',
  },
  {
    value: 'Partial Dismantle Needed',
    desc: 'Only selected trims, handles, mirrors, or lights need dismantling.',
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
    <section className="section">
      <div className="container">
        <div className="quote-layout">
          {/* Left Sticky Consultation Sidebar */}
          <Reveal>
            <aside className="quote-sidebar">
              <div className="card" style={{ padding: 26 }}>
                <h1 className="section-title" style={{ marginBottom: 12 }}>
                  Book A Bay, Or Ask Us Anything About Your Ride.
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                  Tell us about your car or bike, whether you want doorstep pickup or studio drop-off,
                  and whether your vehicle is already opened or needs dismantling &amp; fixing.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                  {[
                    {
                      icon: <ShieldCheck size={18} color="#0284c7" />,
                      text: 'Written quote confirmed after vehicle inspection—no surprise pricing.',
                    },
                    {
                      icon: <Wrench size={18} color="#0284c7" />,
                      text: 'Supports already-opened vehicles as well as full dismantle & refixing.',
                    },
                    {
                      icon: <Clock size={18} color="#0284c7" />,
                      text: `Instant receipt generated & sent to WhatsApp ${WHATSAPP_DISPLAY}.`,
                    },
                  ].map((item) => (
                    <div
                      key={item.text}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.88rem', color: 'var(--text-secondary)' }}
                    >
                      <span style={{ marginTop: 2, flexShrink: 0 }}>{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                >
                  <WhatsAppIcon size={18} />
                  <span>Quick Chat on WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>
              </div>
            </aside>
          </Reveal>

          {/* Right Quote & Booking Form */}
          <Reveal delay={80}>
            <form
              onSubmit={handleSubmit}
              className="card"
              style={{
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
              }}
            >
              {error && (
                <div
                  style={{
                    background: '#fef2f2',
                    border: '1px solid #fca5a5',
                    color: '#991b1b',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              {/* Step 1: Handover Mode */}
              <div>
                <label className="form-label">1. How will the vehicle reach Torqx?</label>
                <div className="option-cards">
                  {[
                    {
                      val: 'Doorstep Vehicle Pickup & Drop',
                      icon: <Truck size={20} color="#0284c7" />,
                      sub: 'We pick up your vehicle from home/office/workshop & deliver back safely.',
                    },
                    {
                      val: 'Customer Brings Vehicle to Studio',
                      icon: <Building2 size={20} color="#0284c7" />,
                      sub: 'Drive or bring your 4W/2W directly to our Torqx Studio (Bay pin shared on WhatsApp).',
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
                        <div style={{ fontWeight: 700, fontSize: '0.93rem', marginBottom: 3 }}>
                          {opt.val}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {opt.sub}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Vehicle Category + Details */}
              <div>
                <label className="form-label">2. Vehicle Type &amp; Model Details</label>
                <div className="option-cards" style={{ marginBottom: 14 }}>
                  {[
                    { val: '4-Wheeler (Car / SUV)', icon: <Car size={20} color="#0284c7" /> },
                    { val: '2-Wheeler (Bike / Scooter)', icon: <Bike size={20} color="#0284c7" /> },
                  ].map((v) => (
                    <button
                      key={v.val}
                      type="button"
                      className={`option-card ${vehicleType === v.val ? 'selected' : ''}`}
                      onClick={() => setVehicleType(v.val)}
                    >
                      {v.icon}
                      <span style={{ fontWeight: 700 }}>{v.val}</span>
                    </button>
                  ))}
                </div>

                <div className="form-grid">
                  <div>
                    <label className="form-label" htmlFor="bk-model">
                      Vehicle Make, Model &amp; Year *
                    </label>
                    <input
                      id="bk-model"
                      type="text"
                      className="input-field"
                      placeholder="e.g. Mahindra XUV700 2024 / Kawasaki ZX-10R"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="bk-reg">
                      Registration Number (Optional)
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
              </div>

              {/* Step 3: Dismantle Status */}
              <div>
                <label className="form-label">
                  3. Vehicle Dismantle Status (Already Opened vs Needs Dismantling) *
                </label>
                <div className="option-cards">
                  {DISMANTLE_STATES.map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      className={`option-card ${dismantleStatus === st.value ? 'selected' : ''}`}
                      onClick={() => setDismantleStatus(st.value)}
                    >
                      <Wrench size={18} color="#0284c7" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 3 }}>
                          {st.value}
                        </div>
                        <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                          {st.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Services Needed + Exact Requirements */}
              <div>
                <label className="form-label">4. Select Services Needed</label>
                <div className="pill-group" style={{ marginBottom: 14 }}>
                  {SERVICES.map((srv) => {
                    const active = selectedServices.includes(srv.title);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        className={`pill-btn ${active ? 'active' : ''}`}
                        onClick={() => toggleService(srv.title)}
                      >
                        {active && <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 6 }} />}
                        {srv.title}
                      </button>
                    );
                  })}
                </div>

                <label className="form-label" htmlFor="bk-exact">
                  Specify Exactly What You Need &amp; Panel / Dismantle Notes *
                </label>
                <textarea
                  id="bk-exact"
                  rows={4}
                  className="textarea-field"
                  placeholder="Example: Front bumper and left headlamp are already opened; need gloss PPF on bonnet + bumper + fenders, replace broken bumper clips, and fix everything back tightly."
                  value={exactRequirements}
                  onChange={(e) => setExactRequirements(e.target.value)}
                  required
                />
              </div>

              {/* Step 5: Customer & Schedule */}
              <div className="form-grid">
                <div>
                  <label className="form-label" htmlFor="bk-name">
                    Full Name *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    className="input-field"
                    placeholder="Your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="bk-phone">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    className="input-field"
                    placeholder="e.g. 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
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
                    Preferred Time Slot *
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

              {/* Submit Bar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Pricing &amp; Quote
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-primary)' }}>
                    Confirmed after inspection on WhatsApp
                  </div>
                </div>

                <button type="submit" className="btn btn-whatsapp btn-lg">
                  <WhatsAppIcon size={19} />
                  <span>Get A Quote on WhatsApp</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
