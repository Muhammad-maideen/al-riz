import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useAdmin } from '../context/useAdmin';

const formatCustomizationSummary = (line) => {
  const parts = [];
  const { portion, spiceLevel, addons } = line.customization;

  if (portion) {
    parts.push(
      portion.price > 0
        ? `${portion.label} (+₹ ${portion.price})`
        : portion.label
    );
  }
  if (spiceLevel) {
    parts.push(spiceLevel);
  }
  if (addons && addons.length > 0) {
    addons.forEach((addon) => {
      parts.push(`+ ${addon.label} (+₹ ${addon.price})`);
    });
  }
  return parts;
};

const CheckoutItemsList = ({
  cart,
  onUpdateQty,
  onRemove,
  compact = false,
}) => {
  const { resolveDishPhoto } = useAdmin();
  const imageSize = compact ? '78px' : '72px';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: compact ? '10px' : '12px',
        maxHeight: compact ? '260px' : '320px',
        overflowY: 'auto',
        paddingRight: compact ? '0' : '4px',
      }}
    >
      {cart.map((line) => {
        const customParts = formatCustomizationSummary(line);
        const lineTotal = line.unitPrice * line.qty;

        return (
          <div
            key={line.key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: compact ? '10px' : '12px',
              borderRadius: '14px',
              backgroundColor: compact
                ? 'rgba(19, 59, 36, 0.55)'
                : 'var(--color-surface-glass)',
              border: compact
                ? '1px solid rgba(242, 168, 29, 0.14)'
                : '1px solid rgba(242, 168, 29, 0.16)',
            }}
          >
            <img
              src={line.item.image || resolveDishPhoto(line.item.id, line.categoryId)}
              alt={line.item.name}
              draggable={false}
              style={{
                width: imageSize,
                height: imageSize,
                borderRadius: '14px',
                objectFit: 'cover',
                flexShrink: 0,
                display: 'block',
                boxShadow: '0 8px 18px rgba(0, 0, 0, 0.36)',
              }}
            />

            <div
              style={{
                minWidth: 0,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '8px',
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-salmond)',
                      fontSize: compact ? '17px' : '18px',
                      fontWeight: '700',
                      color: '#FFFFFF',
                      letterSpacing: '0.02em',
                      lineHeight: 1.15,
                    }}
                  >
                    {line.item.name}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-muted-cream)',
                      marginTop: '3px',
                      opacity: 0.85,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {customParts.join(' • ')}
                  </div>
                  {line.customization.note && (
                    <div
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-turmeric-glow)',
                        fontStyle: 'italic',
                        marginTop: '2px',
                      }}
                    >
                      Note: {line.customization.note}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${line.item.name}`}
                  onClick={() => onRemove(line.key)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(242, 226, 196, 0.6)',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'flex',
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    backgroundColor: 'rgba(242, 168, 29, 0.14)',
                    borderRadius: '9999px',
                    padding: '4px 9px',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease item quantity"
                    onClick={() => onUpdateQty(line.key, -1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-saffron-gold)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 0,
                    }}
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    style={{
                      color: '#FFF',
                      fontSize: '12.5px',
                      fontWeight: '700',
                      minWidth: '14px',
                      textAlign: 'center',
                    }}
                  >
                    {line.qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase item quantity"
                    onClick={() => onUpdateQty(line.key, 1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-saffron-gold)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 0,
                    }}
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <span
                  style={{
                    fontFamily: 'var(--font-salmond)',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'var(--color-saffron-gold)',
                    letterSpacing: '0.03em',
                  }}
                >
                  ₹ {lineTotal}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutItemsList;
