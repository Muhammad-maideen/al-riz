import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Phone,
  MapPin,
  Plus,
  SlidersHorizontal,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { useOrder } from '../context/useOrder';
import { getEffectiveDishPrice, hasDishOffer } from '../data/menuData';
import DishGridCard from '../components/DishGridCard';
import CheckoutItemsList from '../components/CheckoutItemsList';
import OrderSuccessWidget from '../components/OrderSuccessWidget';
import PollachiDeliveryMap from '../components/PollachiDeliveryMap';

const BookTable = () => {
  const { publicCategories, publicCategoryTabs, resolveDishPhoto } = useAdmin();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const {
    cart,
    setCustomizingTarget,
    orderError,
    placedOrder,
    setIsCheckoutOpen,
    customerForm,
    setCustomerForm,
    isMobileApp,
    totalItems,
    grandTotal,
    itemCountById,
    handleQuickAdd,
    updateLineQty,
    removeLine,
    clearCart,
    handlePlaceOrder,
    handleStartNewOrder,
  } = useOrder();

  const effectiveCategory = useMemo(
    () =>
      activeCategory === 'all' || publicCategories.some((c) => c.id === activeCategory)
        ? activeCategory
        : 'all',
    [activeCategory, publicCategories]
  );

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return publicCategories
      .filter((cat) => effectiveCategory === 'all' || cat.id === effectiveCategory)
      .map((cat) => ({
        ...cat,
        items: query
          ? cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                (item.desc || '').toLowerCase().includes(query)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [publicCategories, effectiveCategory, searchQuery]);

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px 14px 13px 42px',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(245, 158, 11, 0.24)',
    borderRadius: '10px',
    color: '#FFF',
    fontSize: '14px',
    outline: 'none',
    transition: 'border 0.25s',
  };

  return (
    <>
      <div className="watermark-bg"></div>

      <section
        style={{
          position: 'relative',
          zIndex: 2,
          paddingTop: isMobileApp ? '50px' : '110px',
          paddingBottom: '36px',
          paddingLeft: '5%',
          paddingRight: '5%',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Top Page Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            justifyContent: 'space-between',
            alignItems: isMobileApp ? 'center' : 'flex-end',
            gap: isMobileApp ? '10px' : '20px',
            marginBottom: isMobileApp ? '16px' : '24px',
          }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <h1
              style={{
                fontFamily: 'var(--font-salmond)',
                fontSize: isMobileApp ? '26px' : 'clamp(42px, 5.5vw, 66px)',
                lineHeight: '1.08',
                letterSpacing: '0.02em',
                color: '#F4F4F4',
                fontWeight: '700',
                margin: 0,
              }}
            >
              Book <span style={{ color: 'var(--color-saffron-gold)' }}>Orders</span>
            </h1>
          </div>

          {!placedOrder && (
            <button
              type="button"
              onClick={() => {
                if (cart.length > 0) {
                  if (isMobileApp) {
                    setIsCheckoutOpen(true);
                  } else {
                    document.getElementById('book-checkout')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                flexShrink: 0,
                whiteSpace: 'nowrap',
                marginLeft: 'auto',
                gap: isMobileApp ? '8px' : '14px',
                padding: isMobileApp ? '8px 14px' : '12px 20px',
                borderRadius: '9999px',
                border: '1px solid rgba(242, 168, 29, 0.28)',
                backgroundColor: isMobileApp ? 'var(--color-dark-clove)' : 'var(--color-surface-glass)',
                cursor: cart.length > 0 ? 'pointer' : 'default',
                boxShadow: isMobileApp ? '0 10px 22px rgba(0, 0, 0, 0.34)' : undefined,
              }}
            >
              <ShoppingBag size={isMobileApp ? 16 : 18} color="var(--color-saffron-gold)" />
              <span style={{ color: '#FFF', fontSize: isMobileApp ? '12.5px' : '14px', fontWeight: '600' }}>
                {isMobileApp ? `${totalItems}` : `${totalItems} ${totalItems === 1 ? 'Item' : 'Items'} Selected`}
              </span>
              <span
                style={{
                  color: 'var(--color-saffron-gold)',
                  fontFamily: 'var(--font-salmond)',
                  fontSize: isMobileApp ? '18px' : '22px',
                  letterSpacing: '0.04em',
                }}
              >
                ₹ {grandTotal}
              </span>
            </button>
          )}
        </div>

        {/* Simple Placed Order Widget */}
        {placedOrder ? (
          <div style={{ padding: '24px 12px 32px' }}>
            <OrderSuccessWidget
              placedOrder={placedOrder}
              onStartNewOrder={handleStartNewOrder}
            />
          </div>
        ) : (
          /* Two-Column Ordering Workspace */
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '32px',
              alignItems: 'flex-start',
            }}
          >
            {/* LEFT COLUMN: Mobile App Cards on mobile, Menu Strips on desktop */}
            <div className="book-left-col">
              {isMobileApp ? (
                <>
                  <div className="mobile-app-search-row">
                    <div className="mobile-app-search-box">
                      <Search size={18} color="var(--color-saffron-gold)" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search biryani, parotta, 65, phirni..."
                        aria-label="Search dishes"
                        className="mobile-app-search-input"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          aria-label="Clear search"
                          onClick={() => setSearchQuery('')}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-muted-cream)',
                            display: 'inline-flex',
                            padding: 0,
                            cursor: 'pointer',
                          }}
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mobile-app-categories" role="tablist" aria-label="Dish categories">
                    {publicCategoryTabs.map((cat) => {
                      const active = effectiveCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`mobile-app-cat-btn${active ? ' is-active' : ''}`}
                        >
                          <div className="mobile-app-cat-tile">
                            <img src={cat.img} alt={cat.label} draggable={false} />
                          </div>
                          <span className="mobile-app-cat-label">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {filteredCategories.map((category) => (
                      <div key={category.id}>
                        <div className="mobile-app-trending-header">
                          <div className="mobile-app-trending-title-wrap">
                            <h2 className="mobile-app-trending-title">{category.title}</h2>
                            <span className="mobile-app-trending-badge">
                              {category.items.length}
                            </span>
                          </div>
                        </div>

                        <div className="mobile-app-product-grid">
                          {category.items.map((item) => (
                            <DishGridCard
                              key={item.id}
                              item={item}
                              categoryId={category.id}
                              categoryTitle={category.title}
                              categoryImage={category.image}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Minimal Search & Category Filter Row */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '14px',
                      marginBottom: '24px',
                      paddingBottom: '14px',
                      borderBottom: '1px solid rgba(242, 168, 29, 0.22)',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
                      {[
                        { id: 'all', title: 'All' },
                        ...publicCategories.map((c) => ({ id: c.id, title: c.title })),
                      ].map((tab) => {
                        const active = effectiveCategory === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveCategory(tab.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              borderBottom: active
                                ? '2px solid var(--color-saffron-gold)'
                                : '2px solid transparent',
                              padding: '4px 0',
                              color: active
                                ? 'var(--color-saffron-gold)'
                                : 'var(--color-muted-cream)',
                              fontSize: '13px',
                              fontWeight: active ? '700' : '500',
                              letterSpacing: '0.06em',
                              textTransform: 'uppercase',
                              cursor: 'pointer',
                            }}
                          >
                            {tab.title}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ position: 'relative', minWidth: 0, flex: '1 1 200px' }}>
                      <Search
                        size={14}
                        color="var(--color-saffron-gold)"
                        style={{
                          position: 'absolute',
                          left: '10px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                        }}
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter biryani, parotta, 65, phirni..."
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          padding: '7px 10px 7px 32px',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(242, 168, 29, 0.25)',
                          borderRadius: '6px',
                          color: '#FFF',
                          fontSize: '13px',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* Alternating Cream Menu Cards */}
                  <div
                    className={`menu-strip-wrap${cart.length === 0 ? ' is-fullscreen' : ''}`}
                  >
                    {filteredCategories.map((category, catIdx) => (
                      <div
                        key={category.id}
                        className={`menu-strip-card${catIdx % 2 === 1 ? ' is-reversed' : ''}`}
                      >
                        <div className="menu-strip-list">
                          <h2 className="menu-strip-title">{category.title}</h2>

                          <div>
                            {category.items.map((item) => {
                              const countInCart = itemCountById[item.id] || 0;
                              return (
                                <div key={item.id} className="menu-strip-row">
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      minWidth: 0,
                                      flex: 1,
                                    }}
                                  >
                                    <img
                                      src={item.image || resolveDishPhoto(item.id, category.id)}
                                      alt=""
                                      style={{
                                        width: '38px',
                                        height: '38px',
                                        borderRadius: '8px',
                                        objectFit: 'cover',
                                        flexShrink: 0,
                                      }}
                                    />
                                    <span className="menu-strip-name" title={item.desc}>
                                      {item.name}
                                    </span>
                                    {countInCart > 0 && (
                                      <span
                                        style={{
                                          fontSize: '11px',
                                          fontWeight: '700',
                                          color: 'var(--color-turmeric-glow)',
                                          backgroundColor: 'rgba(242, 168, 29, 0.16)',
                                          padding: '1px 6px',
                                          borderRadius: '4px',
                                          whiteSpace: 'nowrap',
                                        }}
                                      >
                                        ×{countInCart}
                                      </span>
                                    )}
                                  </div>

                                  <div
                                    className="menu-strip-row-actions"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      flexShrink: 0,
                                    }}
                                  >
                                    <span className="menu-strip-price">
                                      ₹ {getEffectiveDishPrice(item)}
                                      {hasDishOffer(item) && (
                                        <span
                                          style={{
                                            fontSize: '0.78em',
                                            color: 'rgba(242, 226, 196, 0.5)',
                                            textDecoration: 'line-through',
                                            marginLeft: '6px',
                                            fontWeight: 500,
                                          }}
                                        >
                                          ₹ {item.price}
                                        </span>
                                      )}
                                    </span>

                                    <button
                                      type="button"
                                      title={`Add ${item.name}`}
                                      onClick={() => handleQuickAdd(item, category.id)}
                                      className="menu-strip-add-btn"
                                    >
                                      <Plus size={12} strokeWidth={2.5} />
                                      Add
                                    </button>

                                    <button
                                      type="button"
                                      title={`Customize ${item.name}`}
                                      onClick={() =>
                                        setCustomizingTarget({
                                          item,
                                          categoryId: category.id,
                                          categoryTitle: category.title,
                                          categoryImage: category.image,
                                        })
                                      }
                                      className="menu-strip-edit-btn"
                                    >
                                      <SlidersHorizontal size={11} />
                                      Customize
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <motion.div
                          className="menu-strip-cutout"
                          initial={{
                            opacity: 0,
                            scale: 0.88,
                            y: 22,
                            rotate: catIdx % 2 === 1 ? -6 : 6,
                          }}
                          whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <motion.img
                            src={category.image}
                            alt={category.title}
                            animate={{
                              y: [0, -10, 0],
                              rotate: [0, catIdx % 2 === 1 ? -2.2 : 2.2, 0],
                            }}
                            transition={{
                              duration: 4.2 + catIdx * 0.35,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* RIGHT COLUMN (Desktop inline): Opens only after at least one menu item is added */}
            {!isMobileApp && cart.length > 0 && (
              <motion.div
                id="book-checkout"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="book-right-col"
              >
                {/* Live Selected Items & Running Price Summary */}
                <div
                  style={{
                    backgroundColor: 'var(--color-charred-clove)',
                    border: '1px solid var(--color-gold-border)',
                    borderRadius: '22px',
                    padding: '22px',
                    boxShadow: '0 22px 48px rgba(0, 0, 0, 0.48)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '14px',
                      paddingBottom: '12px',
                      borderBottom: '1px solid rgba(242, 168, 29, 0.16)',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: '11px',
                          letterSpacing: '0.18em',
                          color: 'var(--color-saffron-gold)',
                          fontWeight: '700',
                        }}
                      >
                        YOUR ITEMS ({totalItems})
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--color-muted-cream)', marginTop: '2px' }}>
                        Added one by one with customized prices
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={clearCart}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-muted-cream)',
                        fontSize: '12px',
                        cursor: 'pointer',
                        textDecoration: 'underline',
                      }}
                    >
                      Clear All
                    </button>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <CheckoutItemsList
                      cart={cart}
                      onUpdateQty={updateLineQty}
                      onRemove={removeLine}
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(242, 168, 29, 0.2)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12px',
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
                        fontSize: '30px',
                        color: 'var(--color-saffron-gold)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      ₹ {grandTotal}
                    </span>
                  </div>
                </div>

                {/* Customer Details Form (Name & Mobile Number only) */}
                <form
                  onSubmit={handlePlaceOrder}
                  style={{
                    backgroundColor: 'var(--color-surface-glass)',
                    border: '1px solid var(--color-gold-border)',
                    borderRadius: '22px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.18em',
                      color: 'var(--color-saffron-gold)',
                      fontWeight: '700',
                    }}
                  >
                    CUSTOMER DETAILS
                  </div>

                  <div style={{ position: 'relative' }}>
                    <User
                      size={15}
                      style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-saffron-gold)',
                      }}
                    />
                    <input
                      required
                      type="text"
                      value={customerForm.name}
                      onChange={(e) =>
                        setCustomerForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Full Name"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ position: 'relative' }}>
                    <Phone
                      size={15}
                      style={{
                        position: 'absolute',
                        left: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-saffron-gold)',
                      }}
                    />
                    <input
                      required
                      type="tel"
                      value={customerForm.phone}
                      onChange={(e) =>
                        setCustomerForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="WhatsApp Number"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ position: 'relative' }}>
                    <MapPin
                      size={15}
                      style={{
                        position: 'absolute',
                        left: '14px',
                        top: '16px',
                        color: 'var(--color-saffron-gold)',
                      }}
                    />
                    <textarea
                      required
                      rows={2}
                      value={customerForm.address || ''}
                      onChange={(e) =>
                        setCustomerForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      placeholder="Delivery Address (Pollachi Town)"
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <PollachiDeliveryMap
                    customerForm={customerForm}
                    setCustomerForm={setCustomerForm}
                    compact={isMobileApp}
                  />

                  {orderError && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(191, 40, 6, 0.35)',
                        border: '1px solid rgba(242, 168, 29, 0.45)',
                        color: '#FFF',
                        fontSize: '13px',
                      }}
                    >
                      {orderError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      padding: '15px',
                      fontSize: '14px',
                      borderRadius: '12px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '10px',
                      fontWeight: '700',
                      letterSpacing: '0.14em',
                    }}
                  >
                    PLACE ORDER
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        )}
      </section>
    </>
  );
};

export default BookTable;
