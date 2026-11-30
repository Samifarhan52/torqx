import React, { useState } from 'react';
import { Search, Plus, ShoppingCart, Check } from 'lucide-react';
import { STOCK_ITEMS } from '../data/torqxData';
import { formatINR } from '../utils/whatsapp';

const FILTERS = ['All', 'Car (4-Wheeler)', 'Bike (2-Wheeler)', 'Tools & Care'];

export default function ShopPage({ cart, onAddToCart, onOpenCart }) {
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = STOCK_ITEMS.filter((item) => {
    const matchesVehicle =
      vehicleFilter === 'All' || item.vehicleType === vehicleFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q);
    return matchesVehicle && matchesQuery;
  });

  const getCartQty = (id) => cart.find((c) => c.id === id)?.qty || 0;

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">COMPLETE 4W &amp; 2W PPF INVENTORY</span>
            <h1 className="section-title">Torqx Stock Store</h1>
            <p className="section-sub">
              Every roll, pre-cut kit, dismantle clip box, pry tool, squeegee &amp; chemical needed
              for 4-wheeler and 2-wheeler PPF and fixing jobs. Add to cart for instant receipt &amp;
              WhatsApp order confirmation.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onOpenCart}>
            <ShoppingCart size={16} />
            <span>Open Cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
          </button>
        </div>

        <div className="filter-bar">
          <div className="pill-group">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`pill-btn ${vehicleFilter === f ? 'active' : ''}`}
                onClick={() => setVehicleFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="text"
              className="input-field"
              placeholder="Search PPF rolls, clips, 2W kits..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: 48,
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            No matching stock items found. Clear your search filter to see all {STOCK_ITEMS.length}{' '}
            products.
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map((item) => {
              const inCart = getCartQty(item.id);
              return (
                <article key={item.id} className="card">
                  <div className="card-media" style={{ height: 185 }}>
                    <img src={item.image} alt={item.name} />
                    <span className="card-tag">
                      {item.vehicleType} • {item.category}
                    </span>
                  </div>
                  <div className="card-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.73rem',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <span style={{ color: 'var(--accent-primary)' }}>{item.sku}</span>
                      <span style={{ color: '#22c55e' }}>{item.stock}</span>
                    </div>

                    <h2 className="card-title" style={{ fontSize: '1.05rem' }}>
                      {item.name}
                    </h2>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 500 }}>
                      Pack: {item.unit}
                    </div>
                    <p className="card-desc" style={{ fontSize: '0.86rem' }}>
                      {item.desc}
                    </p>

                    <div className="price-row" style={{ marginTop: 'auto', paddingTop: 12 }}>
                      <div>
                        <span className="price-tag">{formatINR(item.price)}</span>
                        <span className="price-strike">{formatINR(item.mrp)}</span>
                      </div>

                      <button
                        type="button"
                        className={`btn btn-sm ${inCart > 0 ? 'btn-secondary' : 'btn-primary'}`}
                        onClick={() => onAddToCart(item)}
                      >
                        {inCart > 0 ? <Check size={14} /> : <Plus size={14} />}
                        <span>{inCart > 0 ? `In Cart (${inCart}) +1` : 'Add to Cart'}</span>
                      </button>
                    </div>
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
