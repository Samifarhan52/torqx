import React, { useState } from 'react';
import { Search, Plus, ShoppingCart, Check, Car, Bike, Package } from 'lucide-react';
import { STOCK_ITEMS } from '../data/torqxData';
import { formatINR } from '../utils/whatsapp';

const FILTERS = [
  { id: 'All', label: 'All Stock', icon: null },
  { id: 'Car (4-Wheeler)', label: 'For Car / SUV', icon: Car },
  { id: 'Bike (2-Wheeler)', label: 'For Bike / Scooter', icon: Bike },
  { id: 'Tools & Care', label: 'Tools & Care', icon: Package },
];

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
      (item.neededFor && item.neededFor.toLowerCase().includes(q)) ||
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
            <span className="eyebrow">CAR &amp; BIKE PPF STOCK HUB</span>
            <h1 className="section-title">Torqx Products &amp; Available Stock</h1>
            <p className="section-sub">
              Tap your vehicle type below to see exactly what PPF rolls, bike kits, bumper fixing
              clips, and tools are in stock and what each item is used for.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onOpenCart}>
            <ShoppingCart size={16} />
            <span>Open Cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
          </button>
        </div>

        <div className="filter-bar">
          <div className="pill-group">
            {FILTERS.map((f) => {
              const Icon = f.icon;
              const count =
                f.id === 'All'
                  ? STOCK_ITEMS.length
                  : STOCK_ITEMS.filter((i) => i.vehicleType === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`pill-btn ${vehicleFilter === f.id ? 'active' : ''}`}
                  onClick={() => setVehicleFilter(f.id)}
                >
                  {Icon && <Icon size={14} style={{ display: 'inline', marginRight: 6 }} />}
                  {f.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="text"
              className="input-field"
              placeholder="Search car PPF, bike kit, bumper clips..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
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
                      <span style={{ color: '#16a34a', fontWeight: 700 }}>
                        ● {item.stockCount || item.stock}
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>{item.sku}</span>
                    </div>

                    <h2 className="card-title" style={{ fontSize: '1.22rem' }}>
                      {item.name}
                    </h2>

                    {item.neededFor && (
                      <div className="needed-badge">{item.neededFor}</div>
                    )}

                    <div style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                      Pack: {item.unit}
                    </div>
                    <p className="card-desc" style={{ fontSize: '0.86rem' }}>
                      {item.desc}
                    </p>

                    <div className="price-row">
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
