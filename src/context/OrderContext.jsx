import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ChevronRight } from 'lucide-react';
import {
  getDefaultCustomization,
  calculateCustomizedUnitPrice,
  getEffectiveDishPrice,
  buildLineKey,
} from '../data/menuData';
import CustomizeDishModal from '../components/CustomizeDishModal';
import CheckoutItemsList from '../components/CheckoutItemsList';
import OrderSuccessWidget from '../components/OrderSuccessWidget';
import PollachiDeliveryMap from '../components/PollachiDeliveryMap';
import { OrderContext } from './useOrder';
import { useAdmin, upsertRegisteredCustomer } from './useAdmin';
import {
  buildWhatsAppOrderUrl,
  formatDisplayPhone,
  formatWhatsAppOrderMessage,
  OWNER_DEFAULT_WHATSAPP,
  sendWhatsAppMessage,
  XOFT_OWNER_CHAT_ID,
} from '../utils/whatsappOrder';

const REGISTERED_CUSTOMER_KEY = 'alriz_registered_customer';
const CART_STORAGE_KEY = 'alriz_cart_items_v1';

const loadSavedCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const EMPTY_CUSTOMER_FORM = {
  name: '',
  phone: '',
  address: '',
  location: null,
};

const loadSavedCustomerForm = () => {
  try {
    const raw = localStorage.getItem(REGISTERED_CUSTOMER_KEY);
    if (!raw) return EMPTY_CUSTOMER_FORM;
    const parsed = JSON.parse(raw);
    return {
      name: parsed.name || '',
      phone: parsed.phone || '',
      address: parsed.address || '',
      location: parsed.location || null,
    };
  } catch {
    return EMPTY_CUSTOMER_FORM;
  }
};

export const OrderProvider = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { settings, syncStorefrontOrders } = useAdmin();
  const [cart, setCart] = useState(loadSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);
  const [customizingTarget, setCustomizingTarget] = useState(null);
  const [orderError, setOrderError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerForm, setCustomerForm] = useState(loadSavedCustomerForm);
  const [isMobileApp, setIsMobileApp] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileApp(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showOverlayCheckout =
    (isCheckoutOpen && (isMobileApp || pathname !== '/book')) ||
    Boolean(placedOrder && pathname !== '/book');

  useEffect(() => {
    if (!showOverlayCheckout) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (placedOrder) {
          setPlacedOrder(null);
          setCart([]);
        }
        setIsCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showOverlayCheckout, placedOrder]);

  const totalItems = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart]
  );

  const grandTotal = useMemo(
    () => cart.reduce((sum, line) => sum + line.unitPrice * line.qty, 0),
    [cart]
  );

  const itemCountById = useMemo(() => {
    const counts = {};
    cart.forEach((line) => {
      counts[line.item.id] = (counts[line.item.id] || 0) + line.qty;
    });
    return counts;
  }, [cart]);

  const addLineToCart = (item, categoryId, customization, qty = 1) => {
    const unitPrice = calculateCustomizedUnitPrice(
      getEffectiveDishPrice(item),
      customization
    );
    const key = buildLineKey(item.id, customization);

    setOrderError('');
    setPlacedOrder(null);
    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, qty: line.qty + qty } : line
        );
      }
      return [
        ...prev,
        {
          key,
          item,
          categoryId,
          customization,
          unitPrice,
          qty,
        },
      ];
    });
  };

  const handleQuickAdd = (item, categoryId) => {
    const defaultCustomization = getDefaultCustomization(categoryId, item);
    addLineToCart(item, categoryId, defaultCustomization, 1);
  };

  const updateLineQty = (key, delta) => {
    setCart((prev) => {
      const next = prev
        .map((line) =>
          line.key === key ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0);
      if (next.length === 0) {
        setIsCheckoutOpen(false);
      }
      return next;
    });
  };

  const removeLine = (key) => {
    setCart((prev) => {
      const next = prev.filter((line) => line.key !== key);
      if (next.length === 0) {
        setIsCheckoutOpen(false);
      }
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    setIsCheckoutOpen(false);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setOrderError(
        'Please select at least one dish from the menu to place your order.'
      );
      return;
    }

    const cleanName = customerForm.name.trim();
    const cleanPhone = customerForm.phone.trim();
    const cleanAddress = (customerForm.address || '').trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (!cleanName) {
      setOrderError('Please enter your full name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setOrderError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!cleanAddress) {
      setOrderError('Please enter your delivery address.');
      return;
    }
    if (customerForm.location?.withinTownLimit === false) {
      setOrderError(
        'Free delivery is available only within Pollachi town limits (5 km).'
      );
      return;
    }

    const registeredCustomer = {
      name: cleanName,
      phone: cleanPhone,
      address: cleanAddress,
      location: customerForm.location || null,
    };

    const now = new Date();
    const orderDate = now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const orderTime = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const orderNumber = `ALR-${Math.floor(1000 + Math.random() * 9000)}`;
    const targetWhatsApp = settings?.whatsapp || OWNER_DEFAULT_WHATSAPP;
    const baseOrder = {
      orderNumber,
      customer: registeredCustomer,
      items: cart.map((line) => ({ ...line })),
      totalItems,
      grandTotal,
      orderDate,
      orderTime,
    };

    const whatsappUrl = buildWhatsAppOrderUrl(baseOrder, targetWhatsApp);
    const newPlacedOrder = {
      ...baseOrder,
      whatsappUrl,
      whatsappDisplayPhone: formatDisplayPhone(XOFT_OWNER_CHAT_ID),
    };

    try {
      const key = 'alriz_storefront_orders_v1';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      const itemsSummary = cart
        .map((line) => `${line.qty}× ${line.item.name}`)
        .join(', ');
      const adminOrderRecord = {
        orderNumber,
        customer: registeredCustomer,
        items: cart.map((line) => ({
          id: line.item?.id,
          name: line.item?.name || 'Dish',
          qty: line.qty,
          unitPrice: line.unitPrice,
          customization: line.customization || null,
          image: line.item?.image || null,
        })),
        itemsSummary,
        totalItems,
        grandTotal,
        status: 'Pending',
        createdAt: `${orderDate}, ${orderTime}`,
      };
      localStorage.setItem(key, JSON.stringify([adminOrderRecord, ...existing].slice(0, 50)));
      localStorage.setItem(REGISTERED_CUSTOMER_KEY, JSON.stringify(registeredCustomer));
      upsertRegisteredCustomer(registeredCustomer);
      if (typeof syncStorefrontOrders === 'function') {
        syncStorefrontOrders();
      }
    } catch {
      // ignore storage errors
    }

    const orderMessage = formatWhatsAppOrderMessage(baseOrder);
    sendWhatsAppMessage(XOFT_OWNER_CHAT_ID, orderMessage)
      .then(() => {
        console.log('Order successfully sent via WhatsApp');
      })
      .catch((err) => {
        console.error('Order is not sent via WhatsApp', err);
      });

    setCart([]);
    setOrderError('');
    setPlacedOrder(newPlacedOrder);

    navigate('/');
  };

  const handleStartNewOrder = useCallback(() => {
    setPlacedOrder(null);
    setCart([]);
    setOrderError('');
    setIsCheckoutOpen(false);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  useEffect(() => {
    if (!placedOrder) return undefined;
    const redirectTimer = setTimeout(() => {
      handleStartNewOrder();
    }, 15000);
    return () => clearTimeout(redirectTimer);
  }, [placedOrder, handleStartNewOrder]);

  const value = {
    cart,
    setCart,
    customizingTarget,
    setCustomizingTarget,
    orderError,
    placedOrder,
    isCheckoutOpen,
    setIsCheckoutOpen,
    customerForm,
    setCustomerForm,
    isMobileApp,
    totalItems,
    grandTotal,
    itemCountById,
    addLineToCart,
    handleQuickAdd,
    updateLineQty,
    removeLine,
    clearCart,
    handlePlaceOrder,
    handleStartNewOrder,
  };

  const showFloatingCartBadge =
    totalItems > 0 &&
    !placedOrder &&
    !isCheckoutOpen &&
    !customizingTarget &&
    !pathname.startsWith('/admin') &&
    (isMobileApp || pathname !== '/book');

  return (
    <OrderContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {showFloatingCartBadge && (
          <motion.button
            key="floating-cart-badge"
            type="button"
            aria-label={`Open cart with ${totalItems} items totalling ₹ ${grandTotal}`}
            onClick={() => setIsCheckoutOpen(true)}
            initial={{ opacity: 0, x: 48, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 48, scale: 0.9 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="floating-cart-badge"
          >
            <span className="floating-cart-icon-wrap">
              <ShoppingBag size={isMobileApp ? 17 : 18} strokeWidth={2.3} />
              <motion.span
                key={totalItems}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                className="floating-cart-count"
              >
                {totalItems}
              </motion.span>
            </span>

            <span className="floating-cart-details">
              <span className="floating-cart-label">
                {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
              </span>
              <motion.span
                key={grandTotal}
                initial={{ opacity: 0.65, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                className="floating-cart-total"
              >
                ₹ {grandTotal}
              </motion.span>
            </span>

            <span className="floating-cart-cta">
              <ChevronRight size={16} strokeWidth={2.5} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {showOverlayCheckout && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="customizer-screen"
        >
          <div className="watermark-bg" style={{ zIndex: 0 }} />

          {placedOrder ? (
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                minHeight: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '28px 20px',
                boxSizing: 'border-box',
              }}
            >
              <OrderSuccessWidget
                placedOrder={placedOrder}
                onStartNewOrder={handleStartNewOrder}
              />
            </div>
          ) : (
            cart.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="customizer-card"
                style={{ gap: '14px', padding: '16px 16px 22px' }}
              >
                {/* Top Header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Back to menu"
                    onClick={() => setIsCheckoutOpen(false)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(242, 168, 29, 0.14)',
                      border: 'none',
                      color: 'var(--color-saffron-gold)',
                      padding: '7px 14px',
                      borderRadius: '9999px',
                      fontSize: '12px',
                      fontWeight: '700',
                      letterSpacing: '0.06em',
                      cursor: 'pointer',
                    }}
                  >
                    <ArrowLeft size={15} /> Back
                  </button>

                  <span
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.18em',
                      color: 'var(--color-saffron-gold)',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                    }}
                  >
                    BOOK CHECKOUT
                  </span>
                </div>

                {/* Selected Items Summary */}
                <div
                  style={{
                    backgroundColor: 'rgba(8, 28, 16, 0.72)',
                    borderRadius: '18px',
                    padding: '14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '11px',
                        letterSpacing: '0.16em',
                        color: 'var(--color-saffron-gold)',
                        fontWeight: '700',
                      }}
                    >
                      YOUR ITEMS ({totalItems})
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-muted-cream)',
                        fontSize: '11.5px',
                        cursor: 'pointer',
                        textDecoration: 'underline',
                      }}
                    >
                      Clear All
                    </button>
                  </div>

                  <CheckoutItemsList
                    cart={cart}
                    onUpdateQty={updateLineQty}
                    onRemove={removeLine}
                    compact={true}
                  />

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(242, 168, 29, 0.16)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '11.5px',
                        letterSpacing: '0.14em',
                        color: 'var(--color-muted-cream)',
                        fontWeight: '700',
                      }}
                    >
                      TOTAL PAYABLE
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '26px',
                        fontWeight: '700',
                        color: 'var(--color-saffron-gold)',
                      }}
                    >
                      ₹ {grandTotal}
                    </span>
                  </div>
                </div>

                {/* Customer Registration & Delivery Form */}
                <form
                  onSubmit={handlePlaceOrder}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      letterSpacing: '0.16em',
                      color: 'var(--color-saffron-gold)',
                      fontWeight: '700',
                    }}
                  >
                    <span>REGISTER &amp; DELIVERY DETAILS</span>
                    {customerForm.name && customerForm.phone && (
                      <span
                        style={{
                          fontSize: '10px',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(74, 222, 128, 0.16)',
                          color: '#4ADE80',
                          letterSpacing: '0.08em',
                        }}
                      >
                        SAVED PROFILE
                      </span>
                    )}
                  </div>

                  <input
                    required
                    type="text"
                    value={customerForm.name}
                    onChange={(e) =>
                      setCustomerForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Full Name"
                    className="mobile-app-field"
                  />

                  <input
                    required
                    type="tel"
                    value={customerForm.phone}
                    onChange={(e) =>
                      setCustomerForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="WhatsApp Number"
                    className="mobile-app-field"
                  />

                  <textarea
                    required
                    rows={2}
                    value={customerForm.address || ''}
                    onChange={(e) =>
                      setCustomerForm((prev) => ({ ...prev, address: e.target.value }))
                    }
                    placeholder="Delivery Address (Pollachi Town)"
                    className="mobile-app-field"
                    style={{ borderRadius: '14px', resize: 'vertical' }}
                  />

                  <PollachiDeliveryMap
                    customerForm={customerForm}
                    setCustomerForm={setCustomerForm}
                    compact={true}
                  />

                  {orderError && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(191, 40, 6, 0.35)',
                        color: '#FFF',
                        fontSize: '12.5px',
                      }}
                    >
                      {orderError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="mobile-app-pill-btn is-gold"
                    style={{
                      width: '100%',
                      padding: '14px 20px',
                      fontSize: '14px',
                      letterSpacing: '0.06em',
                      marginTop: '4px',
                    }}
                  >
                    <ShoppingBag size={16} />
                    PLACE ORDER
                  </button>
                </form>
              </motion.div>
            )
          )}
        </motion.div>
      )}

      {customizingTarget && (
        <CustomizeDishModal
          item={customizingTarget.item}
          categoryId={customizingTarget.categoryId}
          categoryTitle={customizingTarget.categoryTitle}
          categoryImage={customizingTarget.categoryImage}
          onClose={() => setCustomizingTarget(null)}
          onAddCustomized={addLineToCart}
        />
      )}
    </OrderContext.Provider>
  );
};
