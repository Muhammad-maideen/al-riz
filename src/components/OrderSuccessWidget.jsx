import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, MessageCircle } from 'lucide-react';

const SPRAY_PARTICLES = Array.from({ length: 22 }, (_, idx) => {
  const angle = (idx / 22) * Math.PI * 2 + (idx % 3) * 0.14;
  const distance = 75 + (idx % 4) * 32;
  const colors = ['#F2A81D', '#F2D272', '#FFFFFF', '#FF7A45', '#4ADE80'];
  const isRibbon = idx % 3 === 0;
  return {
    id: idx,
    dx: Math.cos(angle) * distance,
    dy: Math.sin(angle) * distance - 18,
    rotate: (idx % 2 === 0 ? 1 : -1) * (140 + idx * 15),
    size: isRibbon ? 8 : 6 + (idx % 3) * 2,
    isRibbon,
    color: colors[idx % colors.length],
    delay: (idx % 5) * 0.03,
    duration: 0.95 + (idx % 4) * 0.12,
  };
});

const OrderSuccessWidget = ({ placedOrder, onStartNewOrder }) => {
  if (!placedOrder) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        margin: '0 auto',
        backgroundColor: 'var(--color-charred-clove)',
        border: '1px solid var(--color-gold-border)',
        borderRadius: '24px',
        padding: '34px 26px',
        boxSizing: 'border-box',
        textAlign: 'center',
        boxShadow: '0 24px 52px rgba(0, 0, 0, 0.58)',
        overflow: 'visible',
      }}
    >
      {/* Celebratory Pop-up Spray Burst */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '56px',
          width: 0,
          height: 0,
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <motion.span
          initial={{ scale: 0.35, opacity: 0.85 }}
          animate={{ scale: 2.3, opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: '-32px',
            top: '-32px',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '2.5px solid var(--color-saffron-gold)',
          }}
        />
        <motion.span
          initial={{ scale: 0.3, opacity: 0.65 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: '-32px',
            top: '-32px',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '2px solid rgba(242, 210, 114, 0.7)',
          }}
        />

        {SPRAY_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: p.dx,
              y: [0, p.dy, p.dy + 28],
              scale: [0, 1.25, 0.75],
              opacity: [1, 1, 0],
              rotate: p.rotate,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'absolute',
              left: `-${p.size / 2}px`,
              top: `-${p.size / 2}px`,
              width: p.isRibbon ? `${p.size * 1.4}px` : `${p.size}px`,
              height: p.isRibbon ? `${p.size * 0.55}px` : `${p.size}px`,
              borderRadius: p.isRibbon ? '3px' : '50%',
              backgroundColor: p.color,
              boxShadow: `0 0 8px ${p.color}`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0, rotate: -24 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.05 }}
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '68px',
          height: '68px',
          borderRadius: '50%',
          backgroundColor: 'rgba(242, 168, 29, 0.14)',
          marginBottom: '16px',
        }}
      >
        <CheckCircle size={42} color="var(--color-saffron-gold)" />
      </motion.div>

      <div
        style={{
          fontSize: '11.5px',
          letterSpacing: '0.18em',
          color: 'var(--color-saffron-gold)',
          fontWeight: '700',
          marginBottom: '8px',
        }}
      >
        ORDER ID: {placedOrder.orderNumber}
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-salmond)',
          fontSize: 'clamp(26px, 5vw, 34px)',
          letterSpacing: '0.02em',
          color: '#FFFFFF',
          margin: '0 0 10px',
          lineHeight: 1.15,
        }}
      >
        Order Placed Successfully
      </h2>

      <p
        style={{
          color: 'var(--color-muted-cream)',
          fontSize: '13.5px',
          lineHeight: '1.55',
          margin: '0 0 18px',
        }}
      >
        Thank you, <strong style={{ color: '#FFFFFF' }}>{placedOrder.customer.name}</strong> ({placedOrder.customer.phone}).
        {placedOrder.customer.address && (
          <>
            <br />
            <span style={{ fontSize: '12.5px', opacity: 0.9 }}>
              Delivery to: {placedOrder.customer.address}
            </span>
          </>
        )}
      </p>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          padding: '10px 18px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(242, 168, 29, 0.12)',
          border: '1px solid rgba(242, 168, 29, 0.28)',
          marginBottom: '20px',
          fontSize: '13px',
          color: 'var(--color-muted-cream)',
        }}
      >
        <span>
          {placedOrder.totalItems} {placedOrder.totalItems === 1 ? 'Item' : 'Items'}
        </span>
        <span style={{ color: 'var(--color-saffron-gold)', fontWeight: '700' }}>
          ₹ {placedOrder.grandTotal}
        </span>
      </div>

      <div
        style={{
          fontSize: '12px',
          color: 'var(--color-muted-cream)',
          opacity: 0.9,
          marginBottom: '14px',
          lineHeight: 1.5,
        }}
      >
        WhatsApp opens with your prefilled order for{' '}
        <strong style={{ color: 'var(--color-saffron-gold)' }}>
          {placedOrder.whatsappDisplayPhone || '+91 63790 74068'}
        </strong>
        . Click Send in WhatsApp to confirm.
      </div>

      {placedOrder.whatsappUrl && (
        <a
          href={placedOrder.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            padding: '13px 20px',
            borderRadius: '9999px',
            backgroundColor: '#25D366',
            color: '#04120A',
            fontSize: '13px',
            fontWeight: '700',
            letterSpacing: '0.06em',
            textDecoration: 'none',
            textTransform: 'uppercase',
            marginBottom: '10px',
            boxSizing: 'border-box',
          }}
        >
          <MessageCircle size={17} strokeWidth={2.4} />
          SEND ORDER ON WHATSAPP
        </a>
      )}

      <button
        type="button"
        onClick={onStartNewOrder}
        className="btn-primary"
        style={{
          width: '100%',
          padding: '13px 22px',
          borderRadius: '9999px',
          fontSize: '13px',
          letterSpacing: '0.1em',
          backgroundColor: placedOrder.whatsappUrl ? 'rgba(242, 168, 29, 0.14)' : undefined,
          color: placedOrder.whatsappUrl ? 'var(--color-saffron-gold)' : undefined,
        }}
      >
        BACK TO HOME
      </button>
    </motion.div>
  );
};

export default OrderSuccessWidget;
