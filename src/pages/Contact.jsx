import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, Flame, Utensils, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [isMobileApp, setIsMobileApp] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileApp(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (isMobileApp) {
    return (
      <>
        <div className="watermark-bg"></div>
        <section className="mobile-app-page" aria-label="Contact Al-Riz">
          <div className="mobile-app-page-header">
            <div>
              <div className="mobile-app-page-subtitle">Newly Opening • Pollachi</div>
              <h1 className="mobile-app-page-title">Reach Al-Riz</h1>
            </div>
            <a href="tel:+916379074068" className="mobile-app-pill-btn is-gold">
              <Phone size={14} /> Call Now
            </a>
          </div>

          <div className="mobile-app-info-grid">
            <div className="mobile-app-info-tile">
              <span className="mobile-app-info-icon">
                <MapPin size={17} />
              </span>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>Location</div>
              <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', lineHeight: 1.4 }}>
                Al-Riz Biriyani (Newly Opening), Pollachi, TN
              </div>
            </div>

            <a href="tel:+916379074068" className="mobile-app-info-tile">
              <span className="mobile-app-info-icon">
                <Phone size={17} />
              </span>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>Order Line</div>
              <div style={{ fontSize: '12px', color: 'var(--color-saffron-gold)', fontWeight: '600', lineHeight: 1.4 }}>
                +91 63790 74068
              </div>
            </a>

            <div className="mobile-app-info-tile">
              <span className="mobile-app-info-icon">
                <Clock size={17} />
              </span>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>Open Daily</div>
              <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', lineHeight: 1.4 }}>
                11:00 AM – 11:00 PM
              </div>
            </div>

            <div className="mobile-app-info-tile">
              <span className="mobile-app-info-icon">
                <Utensils size={17} />
              </span>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>Fresh Dum</div>
              <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', lineHeight: 1.4 }}>
                11 AM &amp; 7 PM Batches
              </div>
            </div>
          </div>

          <div className="mobile-app-surface-card">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '16px 6px' }}>
                <CheckCircle size={42} color="var(--color-saffron-gold)" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '23px', fontWeight: '700', letterSpacing: '0.02em', color: '#FFFFFF', marginBottom: '8px' }}>
                  Enquiry Received
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--color-muted-cream)', lineHeight: '1.55', marginBottom: '16px' }}>
                  Thank you! For immediate bucket orders, call +91 63790 74068.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mobile-app-pill-btn is-gold"
                >
                  New Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '22px', fontWeight: '700', letterSpacing: '0.02em', color: '#FFFFFF', margin: '0 0 4px' }}>
                    Party &amp; Bulk Orders
                  </h2>
                  <p style={{ fontSize: '12.5px', color: 'var(--color-muted-cream)', margin: 0 }}>
                    Events, office lunches &amp; custom bucket quotes.
                  </p>
                </div>

                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  className="mobile-app-field"
                />
                <input
                  required
                  type="tel"
                  placeholder="Mobile Number"
                  className="mobile-app-field"
                />
                <textarea
                  required
                  rows="3"
                  placeholder="Order details (e.g. 2 Family Buckets, Parotta, 65, Phirni...)"
                  className="mobile-app-field"
                  style={{ resize: 'none' }}
                />

                <button
                  type="submit"
                  className="mobile-app-pill-btn is-gold"
                  style={{ width: '100%', padding: '13px 18px', fontSize: '13px', marginTop: '4px' }}
                >
                  <Send size={15} /> Submit Request
                </button>
              </form>
            )}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="watermark-bg"></div>

      <section
        style={{
          paddingTop: 'clamp(96px, 14vw, 115px)',
          paddingBottom: '36px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingLeft: '5%',
          paddingRight: '5%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: '36px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--color-saffron-gold)',
              fontSize: '12px',
              fontWeight: 'bold',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            <Flame size={16} />
            NEWLY OPENING IN POLLACHI • DINE-IN • PARCEL • BUCKETS
          </div>
          <h1 className="text-display" style={{ fontSize: 'clamp(48px, 8vw, 90px)', lineHeight: '0.92', color: '#FFF' }}>
            REACH <span style={{ color: 'var(--color-saffron-gold)' }}>AL-RIZ</span>
          </h1>
        </motion.div>

        <div
          style={{
            width: '100%',
            maxWidth: '1100px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(28px, 5vw, 48px)',
            alignItems: 'start',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {[
              {
                icon: <MapPin size={24} strokeWidth={1.5} />,
                title: 'POLLACHI LOCATION',
                details: 'Al-Riz Biriyani Hotel (Newly Opening)\nPollachi, Tamil Nadu',
              },
              {
                icon: <Phone size={24} strokeWidth={1.5} />,
                title: 'DIRECT ORDER LINE',
                details: '+91 63790 74068\nCall for hot parcels, buckets & catering',
                href: 'tel:+916379074068',
              },
              {
                icon: <Utensils size={24} strokeWidth={1.5} />,
                title: 'HOUSE SPECIALTIES',
                details: 'Chicken Biryani • Tawa Parotta\nChicken Gravy • Chicken 65 • Phirni',
              },
              {
                icon: <Clock size={24} strokeWidth={1.5} />,
                title: 'OPENING & DUM HOURS',
                details: 'Opening in Pollachi • Daily: 11:00 AM - 11:00 PM\nFresh Dum Batches at 11:00 AM & 7:00 PM',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '24px',
                  padding: '18px 0',
                  borderBottom: '1px solid rgba(245, 158, 11, 0.16)',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ color: 'var(--color-saffron-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '4px' }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-display" style={{ fontSize: '24px', color: '#FFF', marginBottom: '8px', letterSpacing: '0.05em' }}>
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      style={{
                        fontFamily: 'var(--font-graphikx)',
                        color: 'var(--color-saffron-gold)',
                        fontSize: '15px',
                        lineHeight: '1.6',
                        whiteSpace: 'pre-line',
                        textDecoration: 'none',
                        fontWeight: '600',
                      }}
                    >
                      {item.details}
                    </a>
                  ) : (
                    <p style={{ fontFamily: 'var(--font-graphikx)', color: 'var(--color-muted-cream)', fontSize: '15px', lineHeight: '1.6', whiteSpace: 'pre-line', margin: 0 }}>
                      {item.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{
              backgroundColor: 'var(--color-surface-glass)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              padding: 'clamp(22px, 4vw, 36px) clamp(18px, 4vw, 32px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '30px',
            }}
          >
            {sent ? (
              <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                <CheckCircle size={48} color="var(--color-saffron-gold)" style={{ margin: '0 auto 18px' }} />
                <h2 className="text-display" style={{ fontSize: '34px', color: '#FFF', marginBottom: '12px' }}>
                  ENQUIRY RECEIVED
                </h2>
                <p style={{ color: 'var(--color-muted-cream)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
                  Thank you for writing to Al-Riz Biriyani, Pollachi! For immediate bucket bookings or parcel pickup, call{' '}
                  <a href="tel:+916379074068" style={{ color: 'var(--color-saffron-gold)', textDecoration: 'none', fontWeight: '600' }}>
                    +91 63790 74068
                  </a>.
                </p>
                <button type="button" onClick={() => setSent(false)} className="btn-primary">
                  NEW ENQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div>
                  <h2 className="text-display" style={{ fontSize: '36px', color: '#FFF', marginBottom: '8px' }}>
                    PARTY &amp; BULK ORDERS
                  </h2>
                  <p style={{ color: 'var(--color-muted-cream)', fontFamily: 'var(--font-graphikx)', fontSize: '14px' }}>
                    Family functions, office lunches, or custom bucket biryani quotes in Pollachi.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-graphikx)', fontSize: '11px', fontWeight: '700', letterSpacing: '0.15em' }}>
                    YOUR NAME
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(245, 158, 11, 0.25)',
                      padding: '10px 0',
                      color: '#FFF',
                      fontFamily: 'var(--font-graphikx)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-graphikx)', fontSize: '11px', fontWeight: '700', letterSpacing: '0.15em' }}>
                    MOBILE NUMBER
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="Mobile Number"
                    style={{
                      width: '100%',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(245, 158, 11, 0.25)',
                      padding: '10px 0',
                      color: '#FFF',
                      fontFamily: 'var(--font-graphikx)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-graphikx)', fontSize: '11px', fontWeight: '700', letterSpacing: '0.15em' }}>
                    ORDER OR EVENT DETAILS
                  </label>
                  <textarea
                    required
                    placeholder="E.g. 2 Family Buckets, 20 Parotta, Chicken Gravy, 65 & Clay-Pot Phirni..."
                    rows="3"
                    style={{
                      width: '100%',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(245, 158, 11, 0.25)',
                      padding: '10px 0',
                      color: '#FFF',
                      fontFamily: 'var(--font-graphikx)',
                      fontSize: '16px',
                      outline: 'none',
                      resize: 'none',
                    }}
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-display"
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--color-saffron-gold)',
                    color: 'var(--color-charred-clove)',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '18px',
                    fontSize: '22px',
                    cursor: 'pointer',
                    marginTop: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                  }}
                >
                  SUBMIT REQUEST <Send size={20} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;
