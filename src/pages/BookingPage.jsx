import React, { useState } from 'react';
import {
  Truck,
  Building2,
  Car,
  Bike,
  Wrench,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { SERVICES, WHATSAPP_DISPLAY } from '../data/torqxData';
import {
  generateId,
  formatINR,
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

  const estimatedTotal = SERVICES.filter((s) => selectedServices.includes(s.title)).reduce(
    (sum, s) => sum + s.price,
    0
  );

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
      estimatedTotal,
    };

    const msg = formatAppointmentWhatsAppMessage(booking);
    const waUrl = buildWhatsAppUrl(msg);
    onBookingCreated(booking, waUrl);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">STUDIO DROP-OFF OR DOORSTEP PICKUP</span>
            <h1 className="section-title">Book Your Torqx Appointment</h1>
            <p className="section-sub">
              Tell us exactly what your 4-wheeler or 2-wheeler needs, whether you will bring it or
              want pickup, and whether it is <strong>already opened/dismantled</strong> or needs{' '}
              <strong>dismantling &amp; fixing</strong>. All details submit straight to WhatsApp{' '}
              {WHATSAPP_DISPLAY} with an official receipt.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
          }}
        >
          {error && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#fecaca',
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
                  icon: <Truck size={20} color="#38bdf8" />,
                  sub: 'We pick up your vehicle from home/office/workshop & deliver back safely.',
                },
                {
                  val: 'Customer Brings Vehicle to Studio',
                  icon: <Building2 size={20} color="#38bdf8" />,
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
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 3 }}>
                      {opt.val}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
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
            <div className="option-cards" style={{ marginBottom: 16 }}>
              {[
                { val: '4-Wheeler (Car / SUV)', icon: <Car size={20} color="#38bdf8" /> },
                { val: '2-Wheeler (Bike / Scooter)', icon: <Bike size={20} color="#38bdf8" /> },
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
                  <Wrench size={18} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 3 }}>
                      {st.value}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
            <div className="pill-group" style={{ marginBottom: 16 }}>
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
                    {srv.title} ({formatINR(srv.price)})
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
              placeholder="Example: Front bumper and left headlamp are already opened; need 8-mil gloss PPF on bonnet + bumper + fenders, replace broken bumper clips, and fix everything back tightly."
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
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Estimated Base Package Total (Final inspected at bay)
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.35rem', fontWeight: 700 }}>
                {estimatedTotal > 0 ? formatINR(estimatedTotal) : 'Custom Quote'}
              </div>
            </div>

            <button type="submit" className="btn btn-whatsapp btn-lg">
              <MessageCircle size={19} />
              <span>Confirm Booking, Generate Receipt &amp; Send to WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
