import React, { useState } from 'react';
import {
  ShoppingBag,
  Truck,
  Building2,
  Wrench,
  MessageCircle,
  AlertCircle,
  Plus,
  Minus,
  Trash2,
} from 'lucide-react';
import { WHATSAPP_DISPLAY } from '../data/torqxData';
import {
  formatINR,
  generateId,
  formatOrderWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const FULFILLMENT_MODES = [
  {
    id: 'Express Doorstep Delivery',
    icon: <Truck size={18} color="#38bdf8" />,
    fee: 250,
    sub: 'Same/Next-day dispatch across city & PAN-India courier.',
  },
  {
    id: 'Studio Counter Pickup (Free)',
    icon: <Building2 size={18} color="#38bdf8" />,
    fee: 0,
    sub: 'Collect packed stock directly from the Torqx Studio Counter.',
  },
  {
    id: 'Install at Torqx Studio Bay',
    icon: <Wrench size={18} color="#38bdf8" />,
    fee: 0,
    sub: 'Reserve stock + have our technicians install/fix on your vehicle.',
  },
];

export default function CheckoutPage({
  cart,
  onUpdateQty,
  onRemove,
  onNavigate,
  onOrderCreated,
}) {
  const [fulfillment, setFulfillment] = useState(FULFILLMENT_MODES[0].id);
  const [paymentMethod, setPaymentMethod] = useState('Pay via UPI / WhatsApp Invoice');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [vehicleNote, setVehicleNote] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const selectedFulfillment = FULFILLMENT_MODES.find((f) => f.id === fulfillment);
  const deliveryFee = cart.length > 0 ? selectedFulfillment?.fee || 0 : 0;
  const total = subtotal + gst + deliveryFee;

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 560 }}>
          <ShoppingBag size={52} color="#38bdf8" style={{ margin: '0 auto 14px' }} />
          <h1 className="section-title" style={{ marginBottom: 10 }}>
            Your Cart is Empty
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
            Add 4-wheeler or 2-wheeler PPF rolls, tank kits, dismantle clips, or care tools from
            our Stock Store to generate an order confirmation and receipt.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('shop')}>
            Browse 4W &amp; 2W Stock
          </button>
        </div>
      </section>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your Name and Phone / WhatsApp number.');
      return;
    }
    if (fulfillment === 'Express Doorstep Delivery' && !address.trim()) {
      setError('Please enter your Delivery Address for doorstep shipping.');
      return;
    }
    setError('');

    const order = {
      id: generateId('ORD'),
      kind: 'order',
      createdAt: new Date().toISOString(),
      createdAtLabel: new Date().toLocaleString('en-IN'),
      items: cart.map((item) => ({
        id: item.id,
        sku: item.sku,
        name: item.name,
        vehicleType: item.vehicleType,
        price: item.price,
        qty: item.qty,
      })),
      subtotal,
      gst,
      deliveryFee,
      total,
      fulfillment,
      paymentMethod,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        vehicleNote: vehicleNote.trim(),
      },
      notes: notes.trim(),
    };

    const msg = formatOrderWhatsAppMessage(order);
    const waUrl = buildWhatsAppUrl(msg);
    onOrderCreated(order, waUrl);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">ORDER CONFIRMATION &amp; RECEIPT</span>
            <h1 className="section-title">Checkout &amp; WhatsApp Dispatch</h1>
            <p className="section-sub">
              Complete your details below to generate your official Torqx Receipt and submit the
              itemized order directly to WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          {/* Customer & Fulfillment Form */}
          <form
            onSubmit={handlePlaceOrder}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {error && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#fecaca',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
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

            <div>
              <label className="form-label">Fulfillment Option</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {FULFILLMENT_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`option-card ${fulfillment === m.id ? 'selected' : ''}`}
                    onClick={() => setFulfillment(m.id)}
                  >
                    {m.icon}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.92rem' }}>
                        <span>{m.id}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                          {m.fee > 0 ? formatINR(m.fee) : 'FREE'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{m.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-grid">
              <div>
                <label className="form-label" htmlFor="chk-name">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  className="input-field"
                  placeholder="Your name or workshop name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label" htmlFor="chk-phone">
                  Phone / WhatsApp *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  className="input-field"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="form-label" htmlFor="chk-addr">
                Delivery / Billing Address {fulfillment === 'Express Doorstep Delivery' ? '*' : '(Optional)'}
              </label>
              <input
                id="chk-addr"
                type="text"
                className="input-field"
                placeholder="Street, Area, City, PIN"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required={fulfillment === 'Express Doorstep Delivery'}
              />
            </div>

            <div className="form-grid">
              <div>
                <label className="form-label" htmlFor="chk-vehicle">
                  Vehicle Model (Optional)
                </label>
                <input
                  id="chk-vehicle"
                  type="text"
                  className="input-field"
                  placeholder="e.g. Creta / R15 V4"
                  value={vehicleNote}
                  onChange={(e) => setVehicleNote(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label" htmlFor="chk-pay">
                  Payment Preference
                </label>
                <select
                  id="chk-pay"
                  className="select-field"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option>Pay via UPI / WhatsApp Invoice</option>
                  <option>Pay at Torqx Studio Counter</option>
                  <option>Cash on Delivery (City Limits)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label" htmlFor="chk-notes">
                Order / Installation Notes (Optional)
              </label>
              <textarea
                id="chk-notes"
                rows={2}
                className="textarea-field"
                placeholder="Any specific roll cut, clip size, or dismantle bay note..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-whatsapp btn-lg">
              <MessageCircle size={19} />
              <span>Place Order, Generate Receipt &amp; Send to WhatsApp</span>
            </button>
          </form>

          {/* Order Items Summary */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 24,
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 16 }}>
              Order Summary ({cart.reduce((s, i) => s + i.qty, 0)} items)
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 58, height: 58, borderRadius: 8, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                      {item.sku} • {item.vehicleType}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 6 }}>
                      {item.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className="qty-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <strong style={{ fontFamily: 'var(--font-mono)' }}>
                        {formatINR(item.price * item.qty)}
                      </strong>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: '0.92rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>GST (18%)</span>
                <span>{formatINR(gst)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Dispatch / Delivery Fee</span>
                <span>{deliveryFee > 0 ? formatINR(deliveryFee) : 'FREE'}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span>Grand Total</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                  {formatINR(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
