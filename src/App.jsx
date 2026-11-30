import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ShopPage from './pages/ShopPage';
import BookingPage from './pages/BookingPage';
import CheckoutPage from './pages/CheckoutPage';
import ReceiptPage from './pages/ReceiptPage';
import OrdersPage from './pages/OrdersPage';
import OutletPage from './pages/OutletPage';

const STORAGE_CART = 'torqx_cart_v1';
const STORAGE_RECORDS = 'torqx_records_v1';

const PAGE_PATHS = {
  home: '/',
  services: '/services',
  shop: '/shop',
  book: '/quote',
  checkout: '/checkout',
  receipt: '/receipt',
  orders: '/receipts',
  outlet: '/studio',
};

function getInitialPage() {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return 'home';
  }
  const path = window.location.pathname.toLowerCase();
  const match = Object.entries(PAGE_PATHS).find(([, p]) => p === path);
  return match ? match[0] : 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [transitioning, setTransitioning] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState(null);
  const [bookingPreset, setBookingPreset] = useState(null);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [toast, setToast] = useState('');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RECORDS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RECORDS, JSON.stringify(records));
    } catch {
      // ignore storage errors
    }
  }, [records]);

  useEffect(() => {
    if (typeof window === 'undefined' || window.location.protocol === 'file:') return undefined;
    const onPop = () => setPage(getInitialPage());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2600);
  };

  const navigate = (targetPage) => {
    if (targetPage === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setTransitioning(true);
    setTimeout(() => {
      setPage(targetPage);
      if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
        const targetPath = PAGE_PATHS[targetPage] || '/';
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => setTransitioning(false), 240);
    }, 260);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.name}" to Cart`);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleBookService = (service, preset = null) => {
    setPreselectedService(service);
    setBookingPreset(preset);
    navigate('book');
  };

  const handleOrderCreated = (order, waUrl) => {
    setRecords((prev) => [order, ...prev]);
    setCart([]);
    setActiveReceipt(order);
    navigate('receipt');
    showToast(`Order ${order.id} confirmed! Sending to WhatsApp...`);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleBookingCreated = (booking, waUrl) => {
    setRecords((prev) => [booking, ...prev]);
    setActiveReceipt(booking);
    navigate('receipt');
    showToast(`Booking ${booking.id} confirmed! Sending to WhatsApp...`);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleViewReceipt = (record) => {
    setActiveReceipt(record);
    navigate('receipt');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div>
      <PageTransition active={transitioning} />

      <Navbar
        currentPage={page}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            onBookService={handleBookService}
          />
        )}
        {page === 'services' && (
          <ServicesPage
            onBookService={handleBookService}
            onNavigate={navigate}
          />
        )}
        {page === 'shop' && (
          <ShopPage
            cart={cart}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {page === 'book' && (
          <BookingPage
            preselectedService={preselectedService}
            bookingPreset={bookingPreset}
            onBookingCreated={handleBookingCreated}
          />
        )}
        {page === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onNavigate={navigate}
            onOrderCreated={handleOrderCreated}
          />
        )}
        {page === 'receipt' && (
          <ReceiptPage record={activeReceipt} onNavigate={navigate} />
        )}
        {page === 'orders' && (
          <OrdersPage
            records={records}
            onViewReceipt={handleViewReceipt}
            onNavigate={navigate}
          />
        )}
        {page === 'outlet' && <OutletPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          navigate('checkout');
        }}
      />

      {toast && (
        <div className="toast-banner no-print" role="status">
          <CheckCircle2 size={17} color="#22c55e" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
