import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import {
  getCustomizationConfig,
  calculateCustomizedUnitPrice,
  getEffectiveDishPrice,
  hasDishOffer,
} from '../data/menuData';
import { useAdmin } from '../context/useAdmin';

const CATEGORY_WRITEUPS = {
  biryani:
    'Prepared in small dum-sealed batches with fragrant rice, roasted whole spices, pure ghee, raita, and house brinjal salna.',
  parotta:
    'Hand-beaten and griddled fresh on our Pollachi iron tawa for crisp golden layers and a soft, flaky center.',
  gravy:
    'Slow-simmered in freshly cracked Tellicherry pepper, small shallots, curry leaves, and roasted house masala.',
  starters:
    'Marinated with ginger-garlic and spice blends, fried crisp to order, and tossed with fresh curry leaves.',
  tiffin:
    'Prepared fresh on the tawa and steamer with fermented batter, served hot with sambar, chutneys, or house salna.',
  eggs:
    'Cooked to order on a seasoned iron tawa with freshly cracked black pepper, shallots, and curry leaves.',
};

const CustomizeDishModal = ({
  item,
  categoryId,
  categoryTitle,
  categoryImage,
  onClose,
  onAddCustomized,
}) => {
  const { resolveDishPhoto } = useAdmin();
  const displayImage = item.image || resolveDishPhoto(item.id, categoryId) || categoryImage;
  const config = getCustomizationConfig(categoryId, item);
  const [portion, setPortion] = useState(config.portions[0]);
  const [spiceLevel, setSpiceLevel] = useState(
    config.spiceLevels[1] || config.spiceLevels[0]
  );
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((entry) => entry.id === addon.id)
        ? prev.filter((entry) => entry.id !== addon.id)
        : [...prev, addon]
    );
  };

  const customization = {
    portion,
    spiceLevel,
    addons: selectedAddons,
    note: note.trim(),
  };

  const basePrice = getEffectiveDishPrice(item);
  const isOffer = hasDishOffer(item);
  const unitPrice = calculateCustomizedUnitPrice(basePrice, customization);
  const lineTotal = unitPrice * qty;
  const craftNote = CATEGORY_WRITEUPS[categoryId];

  const handleConfirm = () => {
    onAddCustomized(item, categoryId, customization, qty);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="customizer-screen"
    >
      <div className="watermark-bg" style={{ zIndex: 0 }} />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="customizer-card"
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
          <span
            style={{
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: 'var(--color-saffron-gold)',
              fontWeight: '700',
              textTransform: 'uppercase',
            }}
          >
            {categoryTitle || 'CUSTOMIZE DISH'}
          </span>

          <button
            type="button"
            aria-label="Close customization"
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(242, 168, 29, 0.14)',
              border: 'none',
              color: 'var(--color-saffron-gold)',
              padding: '7px 14px',
              borderRadius: '9999px',
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              cursor: 'pointer',
            }}
          >
            CLOSE <X size={14} />
          </button>
        </div>

        {/* Rounded Dish Showcase */}
        {displayImage && (
          <div className="customizer-hero-frame">
            <img
              src={displayImage}
              alt={item.name}
              style={{ borderRadius: '18px', objectFit: 'cover' }}
            />
          </div>
        )}

        {/* Price + Quantity Stepper Row */}
        <div className="customizer-price-row">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span
              style={{
                fontFamily: 'var(--font-salmond)',
                fontSize: '32px',
                fontWeight: '700',
                color: 'var(--color-saffron-gold)',
                letterSpacing: '0.03em',
                lineHeight: 1,
              }}
            >
              ₹ {lineTotal}
            </span>
            {isOffer && (
              <span
                style={{
                  fontSize: '14px',
                  color: 'rgba(242, 226, 196, 0.5)',
                  textDecoration: 'line-through',
                }}
              >
                ₹ {item.price * qty}
              </span>
            )}
            {qty > 1 && (
              <span
                style={{
                  fontSize: '12px',
                  color: 'var(--color-muted-cream)',
                  opacity: 0.78,
                }}
              >
                (₹ {unitPrice} each)
              </span>
            )}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((prev) => Math.max(1, prev - 1))}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'rgba(242, 168, 29, 0.16)',
                color: 'var(--color-saffron-gold)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Minus size={15} strokeWidth={2.5} />
            </button>

            <span
              style={{
                fontSize: '17px',
                fontWeight: '700',
                color: '#FFFFFF',
                minWidth: '18px',
                textAlign: 'center',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {qty}
            </span>

            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((prev) => prev + 1)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'var(--color-saffron-gold)',
                color: 'var(--color-charred-clove)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Plus size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Dish Title & Short Write-up */}
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-salmond)',
              fontSize: 'clamp(26px, 5vw, 32px)',
              fontWeight: '700',
              letterSpacing: '0.02em',
              color: '#FFFFFF',
              margin: '0 0 8px',
              lineHeight: 1.15,
            }}
          >
            {item.name}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-graphikx)',
              fontSize: '13.5px',
              color: 'var(--color-muted-cream)',
              lineHeight: '1.6',
              margin: 0,
              opacity: 0.9,
            }}
          >
            {item.desc}
            {craftNote ? `. ${craftNote}` : ''}
          </p>
        </div>

        {/* Portion / Size (Dotted-Leader List) */}
        <div>
          <div
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--color-saffron-gold)',
              marginBottom: '6px',
            }}
          >
            Portion &amp; Size
          </div>
          <div>
            {config.portions.map((opt) => {
              const active = portion.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPortion(opt)}
                  className="customizer-dotted-row"
                >
                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: active ? '600' : '400',
                      color: active ? '#FFFFFF' : 'var(--color-muted-cream)',
                    }}
                  >
                    {opt.label}
                  </span>
                  <span className="customizer-dotted-leader" />
                  <span
                    style={{
                      fontSize: '13.5px',
                      fontWeight: '600',
                      color: active
                        ? 'var(--color-saffron-gold)'
                        : 'var(--color-turmeric-glow)',
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {opt.price === 0 ? `₹ ${basePrice}` : `+₹ ${opt.price}`}
                  </span>
                  <span
                    className={`customizer-radio-ring${active ? ' is-selected' : ''}`}
                  >
                    {active && <span className="customizer-radio-dot" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Add-ons (Dotted-Leader List) */}
        <div>
          <div
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--color-saffron-gold)',
              marginBottom: '6px',
            }}
          >
            Add-Ons &amp; Sides
          </div>
          <div>
            {config.addons.map((addon) => {
              const checked = selectedAddons.some(
                (entry) => entry.id === addon.id
              );
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon)}
                  className="customizer-dotted-row"
                >
                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: checked ? '600' : '400',
                      color: checked ? '#FFFFFF' : 'var(--color-muted-cream)',
                    }}
                  >
                    {addon.label}
                  </span>
                  <span className="customizer-dotted-leader" />
                  <span
                    style={{
                      fontSize: '13.5px',
                      fontWeight: '600',
                      color: checked
                        ? 'var(--color-saffron-gold)'
                        : 'var(--color-turmeric-glow)',
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    +₹ {addon.price}
                  </span>
                  <span
                    className={`customizer-radio-ring${checked ? ' is-selected' : ''}`}
                  >
                    {checked && <span className="customizer-radio-dot" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spice Level & Cooking Note */}
        <div>
          <div
            style={{
              fontFamily: 'Poppins, system-ui, sans-serif',
              fontSize: '15px',
              fontWeight: '600',
              color: 'var(--color-saffron-gold)',
              marginBottom: '10px',
            }}
          >
            {categoryId === 'desserts' ? 'Sweetness & Finish' : 'Spice Level'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
            {config.spiceLevels.map((level) => {
              const active = spiceLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSpiceLevel(level)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '9999px',
                    border: 'none',
                    backgroundColor: active
                      ? 'var(--color-saffron-gold)'
                      : 'rgba(242, 226, 196, 0.08)',
                    color: active
                      ? 'var(--color-charred-clove)'
                      : 'var(--color-muted-cream)',
                    fontWeight: active ? '700' : '500',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    transition: 'background-color 0.18s ease, color 0.18s ease',
                  }}
                >
                  {level}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Cooking note (e.g. less oil, pack salna separately)"
            aria-label="Cooking note"
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid rgba(242, 168, 29, 0.2)',
              backgroundColor: 'rgba(242, 226, 196, 0.05)',
              color: '#FFFFFF',
              fontSize: '13px',
              outline: 'none',
            }}
          />
        </div>

        {/* Centered Pill Add to Order Button */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <button
            type="button"
            onClick={handleConfirm}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '14px 32px',
              border: 'none',
              borderRadius: '9999px',
              backgroundColor: 'var(--color-saffron-gold)',
              color: 'var(--color-charred-clove)',
              fontSize: '14px',
              fontWeight: '700',
              letterSpacing: '0.04em',
              cursor: 'pointer',
              boxShadow: '0 12px 26px rgba(242, 168, 29, 0.28)',
            }}
          >
            <ShoppingBag size={18} strokeWidth={2.2} />
            Add to Order • ₹ {lineTotal}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CustomizeDishModal;
