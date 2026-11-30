import React, { useState } from 'react';
import {
  CheckCircle2,
  Printer,
  Copy,
  Check,
  ArrowLeft,
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { STUDIO_ADDRESS, WHATSAPP_DISPLAY } from '../data/torqxData';
import {
  formatINR,
  formatOrderWhatsAppMessage,
  formatAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export default function ReceiptPage({ record, onNavigate }) {
  const [copied, setCopied] = useState(false);

  if (!record) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="section-title" style={{ marginBottom: 12 }}>
            No Receipt Selected
          </h1>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('orders')}>
            View Saved Orders &amp; Bookings
          </button>
        </div>
      </section>
    );
  }

  const isOrder = record.kind === 'order';
  const waText = isOrder
    ? formatOrderWhatsAppMessage(record)
    : formatAppointmentWhatsAppMessage(record);
  const waUrl = buildWhatsAppUrl(waText);

  const handleCopy = () => {
    navigator.clipboard?.writeText(waText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section">
      <div className="container">
        {/* Confirmation Action Bar */}
        <div
          className="no-print"
          style={{
            maxWidth: 820,
            margin: '0 auto 24px',
            background: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.36)',
            borderRadius: 'var(--radius-md)',
            padding: 20,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CheckCircle2 size={28} color="#22c55e" style={{ flexShrink: 0 }} />
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                {isOrder ? 'Order Confirmed & Receipt Generated!' : 'Appointment Confirmed & Receipt Generated!'}
              </h1>
              <p style={{ fontSize: '0.88rem', color: '#334155' }}>
                Receipt <strong>{record.id}</strong> is saved. Send it directly to Torqx WhatsApp{' '}
                <strong>{WHATSAPP_DISPLAY}</strong> below.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon size={17} />
              <span>Send on WhatsApp ({WHATSAPP_DISPLAY})</span>
            </a>
            <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCopy}>
              {copied ? <Check size={16} color="#22c55e" /> : <Copy size={16} />}
              <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
            </button>
          </div>
        </div>

        {/* Printable Official Receipt Paper */}
        <div className="receipt-paper">
          <div className="receipt-header">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.65rem',
                  letterSpacing: '0.08em',
                  color: '#0f172a',
                }}
              >
                TORQX AUTOMOTIVE
              </div>
              <div style={{ fontSize: '0.84rem', color: '#475569', maxWidth: 360 }}>
                4W &amp; 2W PPF Studio • Car Dismantle &amp; Fixing • Stock Hub
                <br />
                {STUDIO_ADDRESS}
                <br />
                WhatsApp / Desk: {WHATSAPP_DISPLAY}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  display: 'inline-block',
                  background: '#0f172a',
                  color: '#fff',
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  marginBottom: 6,
                }}
              >
                {isOrder ? 'OFFICIAL ORDER RECEIPT' : 'OFFICIAL BOOKING RECEIPT'}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.05rem' }}>
                {record.id}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#475569' }}>{record.createdAtLabel}</div>
            </div>
          </div>

          {isOrder ? (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 16,
                  marginTop: 20,
                  padding: 14,
                  background: '#f8fafc',
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  fontSize: '0.88rem',
                }}
              >
                <div>
                  <strong>Billed To:</strong>
                  <div>{record.customer.name}</div>
                  <div>{record.customer.phone}</div>
                  {record.customer.address && <div>{record.customer.address}</div>}
                </div>
                <div>
                  <strong>Fulfillment &amp; Payment:</strong>
                  <div>Mode: {record.fulfillment}</div>
                  <div>Payment: {record.paymentMethod}</div>
                  {record.customer.vehicleNote && <div>Vehicle: {record.customer.vehicleNote}</div>}
                </div>
              </div>

              <div className="receipt-table-scroll">
                <table className="receipt-table">
                  <thead>
                    <tr>
                      <th>Item / SKU</th>
                      <th>Type</th>
                      <th>Qty</th>
                      <th>Unit Price</th>
                      <th style={{ textAlign: 'right' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.name}</strong>
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{item.sku}</div>
                        </td>
                        <td>{item.vehicleType}</td>
                        <td>{item.qty}</td>
                        <td>{formatINR(item.price)}</td>
                        <td style={{ textAlign: 'right', fontWeight: 600 }}>
                          {formatINR(item.price * item.qty)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ maxWidth: 320, marginLeft: 'auto', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span>Subtotal</span>
                  <span>{formatINR(record.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span>GST (18%)</span>
                  <span>{formatINR(record.gst)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                  <span>Delivery Fee</span>
                  <span>{record.deliveryFee > 0 ? formatINR(record.deliveryFee) : 'FREE'}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 0 0',
                    marginTop: 6,
                    borderTop: '2px solid #0f172a',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                  }}
                >
                  <span>Grand Total</span>
                  <span>{formatINR(record.total)}</span>
                </div>
              </div>
              {record.notes && (
                <div style={{ marginTop: 18, fontSize: '0.86rem', color: '#334155' }}>
                  <strong>Customer Notes:</strong> {record.notes}
                </div>
              )}
            </>
          ) : (
            <>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 16,
                  marginTop: 20,
                  padding: 16,
                  background: '#f8fafc',
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  fontSize: '0.9rem',
                }}
              >
                <div>
                  <strong>Customer &amp; Handover</strong>
                  <div>Name: {record.customerName}</div>
                  <div>Phone: {record.phone}</div>
                  <div>Mode: {record.handoverMode}</div>
                  {record.pickupAddress && <div>Pickup: {record.pickupAddress}</div>}
                </div>
                <div>
                  <strong>Vehicle &amp; Schedule</strong>
                  <div>Type: {record.vehicleType}</div>
                  <div>Model: {record.vehicleModel}</div>
                  {record.regNumber && <div>Reg No: {record.regNumber}</div>}
                  <div>
                    Slot: {record.date} ({record.timeSlot})
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 18,
                  padding: 14,
                  borderRadius: 8,
                  background: '#f0f9ff',
                  border: '1px solid #7dd3fc',
                  fontSize: '0.9rem',
                }}
              >
                <strong>Dismantle &amp; Fixing Status:</strong> {record.dismantleStatus}
              </div>

              <div className="receipt-table-scroll">
                <table className="receipt-table">
                  <thead>
                    <tr>
                      <th>Booked Services &amp; Exact Requirements</th>
                      <th style={{ textAlign: 'right' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.services.map((srv) => (
                      <tr key={srv}>
                        <td>
                          <strong>{srv}</strong>
                        </td>
                        <td style={{ textAlign: 'right', color: '#15803d', fontWeight: 600 }}>
                          Scheduled
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={2}>
                        <strong>Exact Customer Instructions:</strong>
                        <div style={{ marginTop: 4, color: '#334155' }}>
                          {record.exactRequirements}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                  paddingTop: 12,
                  borderTop: '2px solid #0f172a',
                  fontWeight: 700,
                }}
              >
                <span>Quote Status</span>
                <span style={{ fontSize: '1rem', color: '#0284c7' }}>
                  Confirmed After Vehicle Inspection
                </span>
              </div>
            </>
          )}

          <div
            style={{
              marginTop: 26,
              paddingTop: 14,
              borderTop: '1px dashed #cbd5e1',
              fontSize: '0.78rem',
              color: '#64748b',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <span>Thank you for choosing TORQX Automotive Studio.</span>
            <span>WhatsApp Confirmation Line: {WHATSAPP_DISPLAY}</span>
          </div>
        </div>

        <div className="no-print" style={{ maxWidth: 820, margin: '20px auto 0', display: 'flex', justifyContent: 'space-between' }}>
          <button type="button" className="btn btn-ghost" onClick={() => onNavigate('home')}>
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onNavigate('orders')}>
            View All Receipts
          </button>
        </div>
      </div>
    </section>
  );
}
