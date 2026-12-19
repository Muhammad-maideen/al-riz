import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { animate } from 'framer-motion';
import { CircleUserRound, ShoppingBag, X, User, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useOrder } from '../context/useOrder';

/* Crisp solid restaurant-related icons */
const HomeIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.34 3.24a1.05 1.05 0 0 1 1.32 0l8.25 6.6a1 1 0 0 1 .38.78v9.38A1.5 1.5 0 0 1 19.79 21.5h-4.54a1 1 0 0 1-1-1v-5.25a1.25 1.25 0 0 0-1.25-1.25h-2a1.25 1.25 0 0 0-1.25 1.25v5.25a1 1 0 0 1-1 1H4.21a1.5 1.5 0 0 1-1.5-1.5v-9.38a1 1 0 0 1 .38-.78l8.25-6.6Z" />
  </svg>
);

const AboutKitchenIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.5 3.5a4 4 0 0 0-3.89 4.94A3.75 3.75 0 0 0 5.5 15.5V17a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-1.5a3.75 3.75 0 0 0 1.89-7.06A4 4 0 0 0 16.5 3.5c-.97 0-1.86.35-2.56.92a4.02 4.02 0 0 0-3.88 0A3.98 3.98 0 0 0 7.5 3.5ZM6.5 19.5a1 1 0 0 0 0 2h11a1 1 0 1 0 0-2h-11Z" />
  </svg>
);

const MenuIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.75 2.5a.75.75 0 0 1 .75.75V8.5h1V3.25a.75.75 0 0 1 1.5 0V8.5h1V3.25a.75.75 0 0 1 1.5 0V8.5a3.25 3.25 0 0 1-2.5 3.16V20.5a1 1 0 1 1-2 0v-8.84A3.25 3.25 0 0 1 5.5 8.5V3.25a.75.75 0 0 1 .75-.75h.5ZM17.25 2.5a2.75 2.75 0 0 1 2.75 2.75v8.25a1 1 0 0 1-1 1h-1v6a1 1 0 1 1-2 0V3.75A1.25 1.25 0 0 1 17.25 2.5Z" />
  </svg>
);

const OrderBagIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.5 7V6.5a4.5 4.5 0 1 1 9 0V7h2a1.75 1.75 0 0 1 1.74 1.58l.9 9.5A2.75 2.75 0 0 1 18.4 21H5.6a2.75 2.75 0 0 1-2.74-2.92l.9-9.5A1.75 1.75 0 0 1 5.5 7h2Zm2 0h5V6.5a2.5 2.5 0 1 0-5 0V7Zm0 4a.9.9 0 1 0-1.8 0 4.3 4.3 0 1 0 8.6 0 .9.9 0 1 0-1.8 0 2.5 2.5 0 1 1-5 0Z"
    />
  </svg>
);

const ContactPhoneIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M5.62 3.21a1.75 1.75 0 0 1 2.13.45l2.14 2.57a1.75 1.75 0 0 1-.16 2.4l-1.3 1.22a.5.5 0 0 0-.1.59 11.4 11.4 0 0 0 5.23 5.23.5.5 0 0 0 .59-.1l1.22-1.3a1.75 1.75 0 0 1 2.4-.16l2.57 2.14a1.75 1.75 0 0 1 .45 2.13l-.7 1.41a2.75 2.75 0 0 1-2.97 1.48C9.8 20.1 3.9 14.2 2.73 6.88A2.75 2.75 0 0 1 4.21 3.9l1.41-.7Z" />
  </svg>
);

const formatStatusTime = () => {
  const now = new Date();
  const hours = now.getHours() % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

/* Mobile Top Status Icons */
const CellularSignalIcon = ({ online = true }) => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true" style={{ opacity: online ? 1 : 0.35 }}>
    <rect x="0.5" y="8" width="2.6" height="3.5" rx="0.8" />
    <rect x="4.5" y="5.7" width="2.6" height="5.8" rx="0.8" />
    <rect x="8.5" y="3.2" width="2.6" height="8.3" rx="0.8" />
    <rect x="12.5" y="0.5" width="2.6" height="11" rx="0.8" />
  </svg>
);

const WifiSignalIcon = ({ online = true }) => (
  <svg width="15" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true" style={{ opacity: online ? 1 : 0.35 }}>
    <path
      d="M1.5 4.2C5.1 1 10.9 1 14.5 4.2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M4.1 6.9C6.3 4.9 9.7 4.9 11.9 6.9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="8" cy="10" r="1.35" fill="currentColor" />
  </svg>
);

const BatteryStatusIcon = ({ level = 0.85, charging = false }) => {
  const clamped = Math.max(0.12, Math.min(1, level));
  const fillWidth = Math.round(14 * clamped * 10) / 10;

  return (
    <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
      <rect
        x="0.75"
        y="1.25"
        width="19.5"
        height="9.5"
        rx="2.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />
      <rect
        x="2.5"
        y="3"
        width={fillWidth}
        height="6"
        rx="1.2"
        fill={charging ? '#4ADE80' : 'var(--color-saffron-gold)'}
      />
      <path
        d="M21.5 4.2C22.3 4.2 22.8 4.8 22.8 6C22.8 7.2 22.3 7.8 21.5 7.8V4.2Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
    </svg>
  );
};

const NAV_LINKS = [
  { to: '/', label: 'HOME', shortLabel: 'HOME', Icon: HomeIcon },
  { to: '/about', label: 'ABOUT', shortLabel: 'ABOUT', Icon: AboutKitchenIcon },
  { to: '/menu', label: 'MENU', shortLabel: 'MENU', Icon: MenuIcon },
  { to: '/book', label: 'BOOK ORDERS', shortLabel: 'ORDERS', Icon: OrderBagIcon },
  { to: '/contact', label: 'CONTACT', shortLabel: 'CONTACT', Icon: ContactPhoneIcon },
];

const BAR_HEIGHT = 78;
const BAR_TOP = 20;
const DOME_RADIUS = 22;
const DOME_HALF_SPAN = 32;
const DOME_ARC_X = 19;
const DOME_ARC_Y = 12.91;

function buildBottomNavPath(width, activeCenterX) {
  const safeW = Math.max(width, 220);

  if (activeCenterX == null) {
    return `M 0,${BAR_TOP} L ${safeW},${BAR_TOP} L ${safeW},${BAR_HEIGHT} L 0,${BAR_HEIGHT} Z`;
  }

  const leftSpace = activeCenterX;
  const rightSpace = safeW - activeCenterX;
  const s = Math.min(1, leftSpace / DOME_HALF_SPAN, rightSpace / DOME_HALF_SPAN);

  const outer = DOME_HALF_SPAN * s;
  const arcX = DOME_ARC_X * s;
  const arcY = (BAR_TOP - (BAR_TOP - DOME_ARC_Y) * s).toFixed(2);
  const filletCtrlY = (BAR_TOP - (BAR_TOP - 16.7) * s).toFixed(2);
  const domeR = (DOME_RADIUS * s).toFixed(2);
  const bumpL = activeCenterX - outer;
  const bumpR = activeCenterX + outer;

  const arcStartX = activeCenterX - arcX;
  const arcEndX = activeCenterX + arcX;

  return [
    `M 0,${BAR_TOP}`,
    `L ${bumpL.toFixed(2)},${BAR_TOP}`,
    `C ${(activeCenterX - 24.5 * s).toFixed(2)},${BAR_TOP} ${(activeCenterX - 21.2 * s).toFixed(2)},${filletCtrlY} ${arcStartX.toFixed(2)},${arcY}`,
    `A ${domeR},${domeR} 0 0 1 ${arcEndX.toFixed(2)},${arcY}`,
    `C ${(activeCenterX + 21.2 * s).toFixed(2)},${filletCtrlY} ${(activeCenterX + 24.5 * s).toFixed(2)},${BAR_TOP} ${bumpR.toFixed(2)},${BAR_TOP}`,
    `L ${safeW},${BAR_TOP}`,
    `L ${safeW},${BAR_HEIGHT}`,
    `L 0,${BAR_HEIGHT}`,
    'Z',
  ].join(' ');
}

const Navbar = () => {
  const { cart, totalItems, grandTotal, customerForm, openCheckout } = useOrder();
  const navigate = useNavigate();
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const profileInitial = customerForm?.name?.trim()
    ? customerForm.name.trim().charAt(0).toUpperCase()
    : '';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [barWidth, setBarWidth] = useState(360);
  const [statusTime, setStatusTime] = useState(formatStatusTime);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [battery, setBattery] = useState({ level: 0.85, charging: false });
  const lastScrollY = useRef(0);
  const barRef = useRef(null);
  const pathRef = useRef(null);
  const currentCxRef = useRef(null);
  const location = useLocation();

  const activeIndex = NAV_LINKS.findIndex((item) => item.to === location.pathname);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusTime(formatStatusTime());
    }, 15000);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    let batteryManager = null;
    let cancelled = false;
    const syncBattery = () => {
      if (!batteryManager || cancelled) return;
      setBattery({
        level: typeof batteryManager.level === 'number' ? batteryManager.level : 0.85,
        charging: Boolean(batteryManager.charging),
      });
    };

    if (typeof navigator !== 'undefined' && typeof navigator.getBattery === 'function') {
      navigator
        .getBattery()
        .then((bm) => {
          if (cancelled) return;
          batteryManager = bm;
          syncBattery();
          bm.addEventListener('levelchange', syncBattery);
          bm.addEventListener('chargingchange', syncBattery);
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      clearInterval(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (batteryManager) {
        batteryManager.removeEventListener('levelchange', syncBattery);
        batteryManager.removeEventListener('chargingchange', syncBattery);
      }
    };
  }, []);

  const getCenterX = useCallback((width, index) => {
    if (index < 0) return null;
    return (width * (index + 0.5)) / NAV_LINKS.length;
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setIsScrolled(currentY > 36);

      if (currentY <= 80) {
        setIsHidden(false);
      } else if (delta > 6) {
        setIsHidden(true);
      } else if (delta < -6) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.key]);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextW = el.getBoundingClientRect().width;
      if (nextW > 0) setBarWidth(nextW);
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    const targetCx = getCenterX(barWidth, activeIndex);
    const pathEl = pathRef.current;
    if (!pathEl) return;

    if (targetCx == null || currentCxRef.current == null) {
      currentCxRef.current = targetCx;
      pathEl.setAttribute('d', buildBottomNavPath(barWidth, targetCx));
      return;
    }

    const fromCx = currentCxRef.current;
    const controls = animate(fromCx, targetCx, {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        currentCxRef.current = latest;
        pathEl.setAttribute('d', buildBottomNavPath(barWidth, latest));
      },
    });

    return () => controls.stop();
  }, [activeIndex, barWidth, getCenterX]);

  const initialCx = getCenterX(barWidth, activeIndex);
  const initialPath = buildBottomNavPath(barWidth, initialCx);

  return (
    <>
      {/* Mobile-only Top Header Bar (Logo left, Search & Cart right) */}
      <header
        className={`mobile-top-bar${isScrolled ? ' is-scrolled' : ''}`}
        aria-label="Mobile navigation header"
      >
        <Link to="/" className="mobile-top-logo" aria-label="Al-Riz Biriyani Home">
          <img src="/alriz-logo.png" alt="Al-Riz Biriyani" className="mobile-top-logo-img" />
        </Link>

        <div className="mobile-top-actions">
          <button
            type="button"
            className="mobile-top-icon-btn"
            onClick={() => setProfileDrawerOpen(true)}
            aria-label="Profile"
          >
            {profileInitial ? (
              <span className="mobile-top-avatar">{profileInitial}</span>
            ) : (
              <CircleUserRound size={21} strokeWidth={2} />
            )}
          </button>

          <button
            type="button"
            className="mobile-top-icon-btn mobile-top-cart-btn"
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Open cart"
          >
            <ShoppingBag size={19} strokeWidth={2.2} />
            {totalItems > 0 && (
              <span className="mobile-top-cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Profile Drawer */}
      {profileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customer Profile"
          onClick={() => setProfileDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 220,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(86vw, 340px)',
              height: '100%',
              backgroundColor: '#062615',
              borderLeft: '1px solid rgba(212, 175, 55, 0.25)',
              padding: '20px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              boxShadow: '-12px 0 32px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="mobile-top-avatar" style={{ width: '34px', height: '34px', fontSize: '15px' }}>
                  {profileInitial || <User size={16} />}
                </span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>
                    {customerForm?.name?.trim() || 'Guest Customer'}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.68)' }}>
                    Al-Riz Profile
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileDrawerOpen(false)}
                aria-label="Close profile drawer"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#F2E2C4',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                padding: '14px',
                borderRadius: '14px',
                backgroundColor: 'rgba(4, 18, 10, 0.65)',
                border: '1px solid rgba(242, 226, 196, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                fontSize: '13px',
                color: '#F4F4F4',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={14} color="var(--color-saffron-gold)" />
                <span>{customerForm?.phone?.trim() || 'No mobile number saved'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={14} color="var(--color-saffron-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ lineHeight: 1.4 }}>
                  {customerForm?.address?.trim() || 'No delivery address saved'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: 'auto' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setProfileDrawerOpen(false);
                  navigate('/profile');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '12px 16px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                }}
              >
                {customerForm?.name?.trim() ? 'EDIT PROFILE' : 'COMPLETE PROFILE'}
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileDrawerOpen(false);
                  navigate('/book');
                }}
                style={{
                  width: '100%',
                  padding: '11px 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(242, 226, 196, 0.25)',
                  background: 'transparent',
                  color: '#F2E2C4',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Go to Book Orders ({totalItems})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Cart Drawer (Right to Left) */}
      {cartDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
          onClick={() => setCartDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 220,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(88vw, 360px)',
              height: '100%',
              backgroundColor: '#062615',
              borderLeft: '1px solid rgba(212, 175, 55, 0.25)',
              padding: '20px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              boxShadow: '-12px 0 32px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingBag size={18} color="var(--color-saffron-gold)" />
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>
                  Your Cart ({totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close cart drawer"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#F2E2C4',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              {cart.length === 0 ? (
                <div
                  style={{
                    padding: '32px 16px',
                    textAlign: 'center',
                    color: 'rgba(242, 226, 196, 0.68)',
                    fontSize: '13.5px',
                  }}
                >
                  Your cart is empty. Add dishes from the menu!
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={item.lineKey || item.id || idx}
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(4, 18, 10, 0.65)',
                      border: '1px solid rgba(242, 226, 196, 0.12)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '13.5px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.68)' }}>
                        Qty: {item.qty || 1}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: 'var(--color-saffron-gold)',
                        flexShrink: 0,
                      }}
                    >
                      ₹ {(item.unitPrice || item.price || 0) * (item.qty || 1)}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(242, 226, 196, 0.14)',
                paddingTop: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: 'rgba(242, 226, 196, 0.8)' }}>Total</span>
                <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--color-saffron-gold)' }}>
                  ₹ {grandTotal}
                </span>
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setCartDrawerOpen(false);
                  openCheckout();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '12px 16px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                }}
              >
                PROCEED TO BOOK ORDERS
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className={`navbar${isScrolled ? ' is-scrolled' : ''}${isHidden ? ' is-hidden' : ''}`}>
        <Link to="/" className="nav-brand" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img
            src="/alriz-logo.png"
            alt="Al-Riz Biriyani"
            className="nav-logo-img"
          />
        </Link>

        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link${location.pathname === item.to ? ' active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              {item.label}
              {item.to === '/book' && totalItems > 0 && (
                <span
                  style={{
                    backgroundColor: isScrolled
                      ? 'var(--color-charred-clove)'
                      : 'var(--color-saffron-gold)',
                    color: isScrolled
                      ? 'var(--color-saffron-gold)'
                      : 'var(--color-charred-clove)',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '1px 6px',
                    borderRadius: '9999px',
                    lineHeight: 1.4,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Sticky Curved Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="mobile-bottom-nav"
      >
        <div ref={barRef} className="mobile-bottom-nav-inner">
          <svg
            className="mobile-bottom-nav-bg"
            width={barWidth}
            height={BAR_HEIGHT}
            viewBox={`0 0 ${barWidth} ${BAR_HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d={initialPath}
              fill="var(--color-charred-clove)"
            />
          </svg>

          <div className="mobile-bottom-nav-items">
            {NAV_LINKS.map((item) => {
              const Icon = item.Icon;
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  title={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`mobile-bottom-nav-item${isActive ? ' is-active' : ''}`}
                >
                  <span className="mobile-bottom-nav-icon-wrap" style={{ position: 'relative' }}>
                    <Icon size={isActive ? 24 : 21} />
                    {item.to === '/book' && totalItems > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '-4px',
                          right: '-8px',
                          minWidth: '16px',
                          height: '16px',
                          padding: '0 4px',
                          borderRadius: '9999px',
                          backgroundColor: isActive
                            ? 'var(--color-charred-clove)'
                            : 'var(--color-saffron-gold)',
                          color: isActive
                            ? 'var(--color-saffron-gold)'
                            : 'var(--color-charred-clove)',
                          border: '1.5px solid var(--color-charred-clove)',
                          fontSize: '9.5px',
                          fontWeight: '700',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          lineHeight: 1,
                        }}
                      >
                        {totalItems}
                      </span>
                    )}
                  </span>
                  {isActive && (
                    <span className="mobile-bottom-nav-label">{item.shortLabel}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
