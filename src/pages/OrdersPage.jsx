import React from 'react';
import { Receipt, CalendarCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import {
  formatINR,
  formatOrderWhatsAppMessage,
  formatAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export default function OrdersPage({ records, onViewReceipt, onNavigate }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">My Orders &amp; Appointment Receipts</h1>
            <p className="section-sub">
              Access any confirmed Torqx stock order or vehicle appointment receipt, print a PDF
              copy, or re-send details to WhatsApp.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('shop')}>
              Shop Stock
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('book')}>
              New Booking
            </button>
          </div>
        </div>

        {records.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: 56,
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Receipt size={46} color="#ef4444" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 8 }}>
              No Receipts Yet
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              Place a 4W/2W stock order or book an appointment to generate your first official Torqx
              receipt.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={() => onNavigate('book')}>
                Book Appointment
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onNavigate('shop')}>
                Shop PPF Stock
              </button>
            </div>
          </div>
        ) : (
          <div className="grid-2">
            {records.map((rec) => {
              const isOrder = rec.kind === 'order';
              const waUrl = buildWhatsAppUrl(
                isOrder
                  ? formatOrderWhatsAppMessage(rec)
                  : formatAppointmentWhatsAppMessage(rec)
              );

              return (
                <article
                  key={rec.id}
                  className="card"
                  style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, color: '#9e1b22', textTransform: 'uppercase' }}>
                      {isOrder ? <ShoppingBag size={13} /> : <CalendarCheck size={13} />}
                      {isOrder ? 'Stock Order' : 'Appointment'}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {rec.id}
                    </span>
                  </div>

                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                      {isOrder
                        ? `${rec.customer.name} • ${rec.items.length} Item(s)`
                        : `${rec.vehicleModel} (${rec.vehicleType})`}
                    </h3>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {rec.createdAtLabel}
                    </div>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: '#334155' }}>
                    {isOrder ? (
                      <>
                        Fulfillment: <strong>{rec.fulfillment}</strong> • Total:{' '}
                        <strong style={{ color: 'var(--accent-primary)' }}>
                          {formatINR(rec.total)}
                        </strong>
                      </>
                    ) : (
                      <>
                        Mode: <strong>{rec.handoverMode}</strong> • Dismantle:{' '}
                        <strong>{rec.dismantleStatus}</strong>
                      </>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 6 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onViewReceipt(rec)}
                    >
                      <span>Open Receipt</span>
                      <ArrowRight size={14} />
                    </button>
                    <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-sm">
                      <WhatsAppIcon size={14} />
                      <span>Send to WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
