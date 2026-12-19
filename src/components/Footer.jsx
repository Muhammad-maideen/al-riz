import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Phone, MapPin, ChevronDown } from 'lucide-react';

const FooterSection = ({ id, title, isMobile, isOpen, onToggle, children }) => {
  if (!isMobile) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: 'var(--color-dum-maroon)', fontWeight: '700', marginBottom: '4px' }}>
          {title}
        </div>
        {children}
      </div>
    );
  }

  return (
    <div style={{ borderTop: '1px solid rgba(4, 18, 10, 0.14)' }}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`footer-panel-${id}`}
        onClick={() => onToggle(id)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          padding: '15px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          color: 'var(--color-dum-maroon)',
          fontSize: '12px',
          letterSpacing: '0.2em',
          fontWeight: '700',
          textAlign: 'left',
        }}
      >
        <span>{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <ChevronDown size={17} strokeWidth={2.4} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`footer-panel-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '18px' }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [openSection, setOpenSection] = useState(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleToggle = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };


  return (
    <footer
      className="site-footer"
      style={{
        backgroundColor: 'var(--color-saffron-gold)',
        borderTop: '1px solid rgba(4, 18, 10, 0.14)',
        padding: '44px 5% 24px',
        margin: '16px clamp(16px, 3vw, 40px) 24px',
        borderRadius: '36px',
        color: 'var(--color-charred-clove)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Main Minimal Grid / Mobile Accordion */}
        <div
          style={{
            display: isMobile ? 'flex' : 'grid',
            flexDirection: isMobile ? 'column' : undefined,
            gridTemplateColumns: isMobile ? undefined : 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
            gap: isMobile ? '0' : 'clamp(24px, 4vw, 32px)',
            alignItems: isMobile ? 'stretch' : 'start',
            paddingBottom: isMobile ? '8px' : '32px',
          }}
        >
          {/* Brand Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: isMobile ? '10px' : '16px',
              paddingBottom: isMobile ? '18px' : '0',
            }}
          >
            <Link to="/" style={{ display: 'inline-block', textDecoration: 'none' }}>
              <img
                src="/alriz-logo.png"
                alt="Al-Riz Biriyani"
                className="footer-logo-img"
                style={{
                  height: '116px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35))',
                }}
              />
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '2px' }}>
              {[
                {
                  name: 'Instagram',
                  href: 'https://instagram.com',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  name: 'Facebook',
                  href: 'https://facebook.com',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  ),
                },
                {
                  name: 'WhatsApp',
                  href: 'https://wa.me/916379074068',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  ),
                },
                {
                  name: 'Pinterest',
                  href: 'https://pinterest.com',
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 20l4-9" />
                      <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -3, scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{
                    color: '#0D2818',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <FooterSection
            id="navigation"
            title="NAVIGATION"
            isMobile={isMobile}
            isOpen={openSection === 'navigation'}
            onToggle={handleToggle}
          >
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/menu', label: 'Kitchen Menu' },
              { to: '/book', label: 'Book Orders' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  opacity: 0.92,
                  transition: 'color 0.2s ease, opacity 0.2s ease',
                  width: 'fit-content',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-dum-maroon)';
                  e.currentTarget.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#FFFFFF';
                  e.currentTarget.style.opacity = '0.92';
                }}
              >
                {item.label}
              </Link>
            ))}
          </FooterSection>

          {/* Location & Hours Column */}
          <FooterSection
            id="visit"
            title="VISIT & HOURS"
            isMobile={isMobile}
            isOpen={openSection === 'visit'}
            onToggle={handleToggle}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', lineHeight: '1.65', color: '#FFFFFF', fontWeight: '600' }}>
              <MapPin size={15} color="var(--color-dum-maroon)" style={{ marginTop: '4px', flexShrink: 0 }} />
              <span>
                Al-Riz Biriyani Hotel (Newly Opening)
                <br />
                Pollachi, Tamil Nadu
              </span>
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.9)', fontWeight: '500', lineHeight: '1.6' }}>
              Open Daily • 11:00 AM – 11:00 PM
              <br />
              Dum Batches at 11:00 AM &amp; 7:00 PM
            </div>
            <a
              href="https://maps.google.com/?q=Pollachi,Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-dum-maroon)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '0.06em',
                marginTop: '4px',
                width: 'fit-content',
              }}
            >
              Get Directions <ArrowUpRight size={14} />
            </a>
          </FooterSection>

          {/* Direct Order Column */}
          <FooterSection
            id="direct-order"
            title="DIRECT ORDER"
            isMobile={isMobile}
            isOpen={openSection === 'direct-order'}
            onToggle={handleToggle}
          >
            <a
              href="tel:+916379074068"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontFamily: 'var(--font-salmond)',
                fontSize: '26px',
                letterSpacing: '0.06em',
                width: 'fit-content',
              }}
            >
              <Phone size={18} color="var(--color-dum-maroon)" />
              +91 63790 74068
            </a>
            <p style={{ fontSize: '13px', lineHeight: '1.6', color: 'rgba(255, 255, 255, 0.92)', fontWeight: '500' }}>
              Dine-in, hot parcels &amp; family bucket biryani pre-orders across Pollachi.
            </p>
            <Link
              to="/book"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--color-dum-maroon)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '0.06em',
                width: 'fit-content',
              }}
            >
              Book Orders <ArrowUpRight size={14} />
            </Link>
          </FooterSection>
        </div>

        {/* Minimal Bottom Hairline Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(4, 18, 10, 0.18)',
            paddingTop: '18px',
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: isMobile ? '10px' : '16px',
            fontSize: '12px',
            color: 'rgba(255, 255, 255, 0.88)',
            fontWeight: '500',
            letterSpacing: '0.08em',
          }}
        >
          <span>&copy; 2026 Al-Riz Biriyani • Newly Opening in Pollachi, Tamil Nadu</span>
          <motion.a
            href="https://mohammed-maideen-folio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, opacity: 1 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              color: 'var(--color-dum-maroon)',
              textDecoration: 'none',
              letterSpacing: '0.1em',
              fontSize: '11px',
              fontWeight: '700',
              opacity: 0.92,
            }}
          >
            Developed by Mohammed Maideen <ArrowUpRight size={13} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
