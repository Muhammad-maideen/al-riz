import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import HTMLFlipBook from 'react-pageflip';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  MapPin,
  Search,
  BookOpen,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { getEffectiveDishPrice } from '../data/menuData';
import DishGridCard from '../components/DishGridCard';

const Page = React.forwardRef(({ data }, ref) => {
  if (!data) {
    return (
      <div className="page" ref={ref}>
        <div
          style={{
            width: '100%',
            height: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#FFFFFF',
          }}
        />
      </div>
    );
  }

  if (data.type === 'cover') {
    return (
      <div className="page" ref={ref}>
        <div
          style={{
            width: '100%',
            height: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#FFFFFF',
            backgroundImage: 'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #FDFBF7 100%)',
            padding: 'clamp(14px, 3vw, 26px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: 'inset 0 0 32px rgba(20, 18, 16, 0.08)',
            color: '#141210',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              border: '1.5px solid rgba(217, 119, 6, 0.45)',
              padding: 'clamp(16px, 3vw, 26px) clamp(14px, 2.5vw, 18px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: '10px', letterSpacing: '0.26em', color: '#B45309', fontWeight: '700' }}>
              NEWLY OPENING IN POLLACHI
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <img
                src="/alriz-logo.png"
                alt="Al-Riz Biriyani"
                style={{ height: 'clamp(96px, 22vw, 155px)', width: 'auto', objectFit: 'contain', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.18))' }}
              />
              <p style={{ fontFamily: 'var(--font-graphikx)', fontSize: '12.5px', color: '#44403C', maxWidth: '250px', marginTop: '6px' }}>
                {data.tagline}
              </p>
            </div>

            <div style={{ fontSize: '11px', color: '#57534E', letterSpacing: '0.12em', lineHeight: '1.7', paddingBottom: '26px' }}>
              <div style={{ color: '#B45309', fontWeight: '700' }}>{data.location}</div>
              <div style={{ fontWeight: '600', color: '#141210' }}>{data.phone}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (data.type === 'back') {
    return (
      <div className="page" ref={ref}>
        <div
          style={{
            width: '100%',
            height: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#FFFFFF',
            padding: 'clamp(20px, 4vw, 34px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: 'inset 0 0 32px rgba(20, 18, 16, 0.08)',
          }}
        >
          <img
            src="/alriz-logo.png"
            alt="Al-Riz Biriyani"
            style={{ width: '50px', height: '50px', objectFit: 'contain', marginBottom: '16px' }}
          />
          <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '34px', color: 'var(--color-dum-maroon)', letterSpacing: '0.08em', marginBottom: '12px' }}>
            {data.title}
          </h3>
          <p style={{ color: '#57534E', fontSize: '13px', maxWidth: '240px', lineHeight: '1.6', marginBottom: '18px' }}>
            Pre-book family buckets, wedding feasts, and office lunch parcels across Pollachi.
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#141210', fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>
            <MapPin size={15} color="#B45309" /> {data.location}
          </p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#B45309', fontSize: '15px', fontWeight: '700', marginBottom: '14px' }}>
            <Phone size={15} /> {data.phone}
          </p>
          <p style={{ color: '#57534E', fontSize: '12px', letterSpacing: '0.1em' }}>
            {data.hours}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page" ref={ref}>
      <div
        style={{
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          backgroundColor: '#FFFFFF',
          padding: 'clamp(18px, 3vw, 26px) clamp(18px, 3.5vw, 32px)',
          boxShadow: 'inset 0 0 28px rgba(20, 18, 16, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#B45309', fontWeight: '700', marginBottom: '4px' }}>
            {data.eyebrow}
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-salmond)',
              fontSize: 'clamp(22px, 5vw, 28px)',
              color: 'var(--color-dum-maroon)',
              letterSpacing: '0.06em',
              borderBottom: '2px solid #F59E0B',
              paddingBottom: '8px',
              marginBottom: '12px',
            }}
          >
            {data.title}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {data.items.map((item, idx) => (
              <div key={idx} style={{ borderBottom: '1px dashed rgba(20, 18, 16, 0.16)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '7px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' }}>
                    <span style={{ fontFamily: 'var(--font-salmond)', fontSize: '16px', fontWeight: '700', letterSpacing: '0.02em', color: '#141210' }}>
                      {item.name}
                    </span>
                    <span style={{ fontFamily: 'var(--font-salmond)', fontSize: '16px', fontWeight: '700', color: '#B45309', whiteSpace: 'nowrap' }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{ fontSize: '11px', color: '#57534E', lineHeight: '1.35', marginTop: '2px' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', letterSpacing: '0.16em', color: '#78716C', fontWeight: '600', paddingTop: '6px' }}>
          <span>AL-RIZ • POLLACHI</span>
          <span>+91 63790 74068</span>
        </div>
      </div>
    </div>
  );
});

const Menu = () => {
  const {
    publicCategories,
    publicCategoryTabs,
    publicCombos,
    settings,
    resolveDishPhoto,
  } = useAdmin();
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [mobileCategory, setMobileCategory] = useState('all');
  const [mobileSearch, setMobileSearch] = useState('');
  const [showFlipbookMobile, setShowFlipbookMobile] = useState(false);
  const flipBookRef = useRef(null);

  const menuPages = useMemo(() => {
    const categoryPages = publicCategories
      .filter((cat) => cat.items.length > 0)
      .map((cat) => ({
        type: 'category',
        eyebrow: cat.eyebrow || 'HOUSE SPECIALS',
        title: cat.title.toUpperCase(),
        items: cat.items.map((item) => ({
          name: item.name,
          desc: item.desc,
          image: item.image || resolveDishPhoto(item.id, cat.id),
          price: `${settings.currencySymbol} ${getEffectiveDishPrice(item)}`,
        })),
      }));

    const comboPages =
      publicCombos.length > 0
        ? [
            {
              type: 'category',
              eyebrow: 'POLLACHI OPENING SPECIALS',
              title: 'AL-RIZ FEAST COMBOS',
              items: publicCombos.map((combo) => ({
                name: combo.name,
                desc: combo.desc,
                image: combo.image,
                price: `${settings.currencySymbol} ${combo.comboPrice}`,
              })),
            },
          ]
        : [];

    const categorySummary =
      publicCategories.map((c) => c.title).join(' • ') || 'Fresh Kitchen Menu';

    return [
      {
        type: 'cover',
        title: 'AL-RIZ',
        subtitle: 'BIRIYANI HOTEL',
        tagline: `${settings.cityLabel} • ${categorySummary}`,
        location: settings.address,
        phone: settings.phone,
      },
      ...categoryPages,
      ...comboPages,
      {
        type: 'back',
        title: settings.cityLabel.toUpperCase(),
        location: settings.address,
        phone: settings.phone,
        hours: `Open Daily: ${settings.openingHours}`,
      },
    ];
  }, [publicCategories, publicCombos, settings, resolveDishPhoto]);

  const effectiveCategory = useMemo(
    () =>
      mobileCategory === 'all' || publicCategories.some((c) => c.id === mobileCategory)
        ? mobileCategory
        : 'all',
    [mobileCategory, publicCategories]
  );

  const safeCurrentPage = Math.min(currentPage, Math.max(0, menuPages.length - 1));

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobileApp = viewportWidth <= 768;
  const isCompact = viewportWidth < 1024;
  const mobileBookWidth = Math.min(380, Math.max(280, viewportWidth - 36));
  const mobileBookHeight = Math.max(480, Math.round(mobileBookWidth * 1.46));
  const desktopScale = isCompact ? 1 : Math.min(1, (viewportWidth - 80) / 1160);

  const activeShowcase = useMemo(() => {
    if (effectiveCategory === 'all') {
      return {
        id: 'all',
        eyebrow: settings.cityLabel.toUpperCase(),
        title: 'Al-Riz Signature Feast',
        desc:
          publicCategories.map((c) => c.title).join(', ') ||
          'Fresh dishes prepared hot to order.',
        image: '/thali.png',
      };
    }
    const found = publicCategories.find((c) => c.id === effectiveCategory);
    return {
      id: found?.id || 'all',
      eyebrow: found?.eyebrow || 'HOUSE SPECIALS',
      title: found?.title || 'House Specials',
      desc: `${found?.items?.length || 0} fresh dishes prepared hot to order in Pollachi.`,
      image: found?.image || '/biryani-hero.png',
    };
  }, [effectiveCategory, publicCategories, settings.cityLabel]);

  const mobileDishes = useMemo(() => {
    const query = mobileSearch.trim().toLowerCase();
    return publicCategories
      .filter((cat) => effectiveCategory === 'all' || cat.id === effectiveCategory)
      .flatMap((cat) =>
        cat.items
          .filter(
            (item) =>
              !query ||
              item.name.toLowerCase().includes(query) ||
              (item.desc || '').toLowerCase().includes(query)
          )
          .map((item) => ({
            ...item,
            categoryId: cat.id,
            categoryTitle: cat.title,
            categoryImage: cat.image,
            img: item.image || resolveDishPhoto(item.id, cat.id),
          }))
      );
  }, [publicCategories, effectiveCategory, mobileSearch, resolveDishPhoto]);

  const handlePageChange = (e) => {
    setCurrentPage(e.data);
    setIsOpen(e.data !== 0);
  };

  const closeMenu = () => {
    if (flipBookRef.current) {
      flipBookRef.current.pageFlip().flip(0);
    }
  };

  const flipNext = () => {
    if (flipBookRef.current) {
      flipBookRef.current.pageFlip().flipNext();
    }
  };

  const flipPrev = () => {
    if (flipBookRef.current) {
      flipBookRef.current.pageFlip().flipPrev();
    }
  };

  const infoCopy = (
    <>
      <h2
        style={{
          fontFamily: 'var(--font-salmond)',
          fontSize: 'clamp(34px, 5.5vw, 68px)',
          color: '#FFF',
          marginBottom: '16px',
          fontWeight: '700',
          textTransform: 'uppercase',
          lineHeight: '1',
        }}
      >
        Flavours That<br />
        <span
          style={{
            fontFamily: 'var(--font-salmond)',
            color: 'var(--color-saffron-gold)',
            textTransform: 'none',
            fontWeight: '700',
            fontSize: 'clamp(32px, 4.8vw, 56px)',
          }}
        >
          Stay With You.
        </span>
      </h2>

      <p
        style={{
          color: 'var(--color-muted-cream)',
          fontFamily: 'var(--font-graphikx)',
          fontSize: '15px',
          lineHeight: '1.6',
          marginBottom: '24px',
        }}
      >
        Newly opening in Pollachi — turn the pages to explore Al-Riz&apos;s Chicken Biryani, tawa-beaten Parottas, rich Chicken Gravies, crispy Chicken 65, and chilled Clay-Pot Phirni.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
          gap: '20px',
          textAlign: 'left',
        }}
      >
        <div>
          <div style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-salmond)', fontSize: '23px', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '6px' }}>Chicken Biryani</div>
          <div style={{ color: 'var(--color-muted-cream)', fontFamily: 'var(--font-graphikx)', fontSize: '13px', lineHeight: '1.5' }}>Chicken, Mutton, 65 &amp; Family Bucket Biryani served with raita &amp; salna.</div>
        </div>
        <div>
          <div style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-salmond)', fontSize: '23px', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '6px' }}>Tawa Parotta &amp; Gravy</div>
          <div style={{ color: 'var(--color-muted-cream)', fontFamily: 'var(--font-graphikx)', fontSize: '13px', lineHeight: '1.5' }}>Flaky, Bun &amp; Kothu Parotta paired with Chettinad &amp; Pepper Chicken Gravy.</div>
        </div>
        <div>
          <div style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-salmond)', fontSize: '23px', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '6px' }}>Crispy Chicken 65</div>
          <div style={{ color: 'var(--color-muted-cream)', fontFamily: 'var(--font-graphikx)', fontSize: '13px', lineHeight: '1.5' }}>Signature Chicken 65, Boneless Chilly, Pepper Dry &amp; Lollipop starters.</div>
        </div>
        <div>
          <div style={{ color: 'var(--color-saffron-gold)', fontFamily: 'var(--font-salmond)', fontSize: '23px', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '6px' }}>Clay-Pot Phirni</div>
          <div style={{ color: 'var(--color-muted-cream)', fontFamily: 'var(--font-graphikx)', fontSize: '13px', lineHeight: '1.5' }}>Chilled Saffron, Badam &amp; Rose Clay-Pot Phirni to finish your feast.</div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="watermark-bg"></div>

      {isMobileApp && !showFlipbookMobile ? (
        <section className="mobile-app-page" aria-label="Mobile kitchen menu">
          <div className="mobile-app-page-header">
            <div>
              <div className="mobile-app-page-subtitle">Newly Opening • Pollachi</div>
              <h1 className="mobile-app-page-title">Kitchen Menu</h1>
            </div>
            <button
              type="button"
              onClick={() => setShowFlipbookMobile(true)}
              className="mobile-app-pill-btn"
            >
              <BookOpen size={14} /> Book View
            </button>
          </div>

          <div className="mobile-app-search-row">
            <div className="mobile-app-search-box">
              <Search size={18} color="var(--color-saffron-gold)" />
              <input
                type="text"
                value={mobileSearch}
                onChange={(e) => setMobileSearch(e.target.value)}
                placeholder="Search biryani, parotta, 65, phirni..."
                aria-label="Search kitchen menu"
                className="mobile-app-search-input"
              />
              {mobileSearch && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setMobileSearch('')}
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

          <div className="mobile-app-categories" role="tablist" aria-label="Menu categories">
            {publicCategoryTabs.map((cat) => {
              const active = effectiveCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileCategory(cat.id)}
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

          {/* Animated Highlight Menu Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeShowcase.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mobile-menu-showcase-card"
            >
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.16em',
                    color: 'var(--color-saffron-gold)',
                    fontWeight: '700',
                    marginBottom: '4px',
                  }}
                >
                  {activeShowcase.eyebrow}
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-salmond)',
                    fontSize: '23px',
                    fontWeight: '700',
                    letterSpacing: '0.02em',
                    color: '#FFFFFF',
                    lineHeight: 1.15,
                    margin: '0 0 6px',
                  }}
                >
                  {activeShowcase.title}
                </h2>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--color-muted-cream)',
                    lineHeight: 1.45,
                    margin: 0,
                    opacity: 0.9,
                  }}
                >
                  {activeShowcase.desc}
                </p>
              </div>

              <motion.img
                src={activeShowcase.image}
                alt={activeShowcase.title}
                draggable={false}
                className="mobile-menu-showcase-img"
                animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </AnimatePresence>

          <div className="mobile-app-trending-header">
            <div className="mobile-app-trending-title-wrap">
              <h2 className="mobile-app-trending-title">All Dishes</h2>
              <span className="mobile-app-trending-badge">{mobileDishes.length}</span>
            </div>
            <Link to="/book" className="mobile-app-see-all">
              Order Cart →
            </Link>
          </div>

          {mobileDishes.length === 0 ? (
            <div className="mobile-app-surface-card" style={{ textAlign: 'center', fontSize: '13px', color: 'var(--color-muted-cream)' }}>
              No matching dishes found.
            </div>
          ) : (
            <motion.div layout className="mobile-app-product-grid">
              <AnimatePresence mode="popLayout">
                {mobileDishes.map((dish, idx) => (
                  <DishGridCard
                    key={dish.id}
                    item={dish}
                    categoryId={dish.categoryId}
                    categoryTitle={dish.categoryTitle}
                    categoryImage={dish.categoryImage}
                    photo={dish.img}
                    animateProps={{
                      layout: true,
                      initial: { opacity: 0, y: 18, scale: 0.94 },
                      animate: { opacity: 1, y: 0, scale: 1 },
                      exit: { opacity: 0, scale: 0.92 },
                      transition: {
                        duration: 0.36,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>
      ) : (
      <section
        className="poster-section"
        style={{
          paddingTop: viewportWidth <= 768 ? '50px' : isCompact ? '96px' : '110px',
          paddingBottom: '28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {isMobileApp && (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
            <button
              type="button"
              onClick={() => setShowFlipbookMobile(false)}
              className="mobile-app-pill-btn"
            >
              <ChevronLeft size={15} /> Back to Menu Grid
            </button>
          </div>
        )}
        <h1 className="text-display" style={{ marginBottom: '20px', paddingTop: '0', lineHeight: '1', fontSize: 'clamp(36px, 6vw, 72px)', textAlign: 'center' }}>
          OUR KITCHEN MENU
        </h1>

        {isCompact ? (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            {/* Mobile Flip Controls (kept above the book so they never sit behind the sticky bottom nav) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <button
                type="button"
                onClick={flipPrev}
                disabled={currentPage === 0}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 16px',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: 'var(--color-surface-glass)',
                  color: 'var(--color-saffron-gold)',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                  opacity: currentPage === 0 ? 0.45 : 1,
                }}
              >
                <ChevronLeft size={16} /> Prev
              </button>

              <span
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.12em',
                  color: 'var(--color-muted-cream)',
                  fontWeight: '600',
                }}
              >
                PAGE {safeCurrentPage + 1} / {menuPages.length}
              </span>

              <button
                type="button"
                onClick={flipNext}
                disabled={safeCurrentPage >= menuPages.length - 1}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 16px',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: 'var(--color-saffron-gold)',
                  color: 'var(--color-charred-clove)',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: safeCurrentPage >= menuPages.length - 1 ? 'not-allowed' : 'pointer',
                  opacity: safeCurrentPage >= menuPages.length - 1 ? 0.45 : 1,
                }}
              >
                Next <ChevronRight size={16} />
              </button>

              {isOpen && (
                <button
                  type="button"
                  onClick={closeMenu}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '9px 14px',
                    borderRadius: '9999px',
                    border: 'none',
                    backgroundColor: 'rgba(245, 158, 11, 0.14)',
                    color: 'var(--color-saffron-gold)',
                    fontSize: '11px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  <X size={14} /> Cover
                </button>
              )}
            </div>

            <div
              style={{
                width: `${mobileBookWidth}px`,
                height: `${mobileBookHeight}px`,
                margin: '0 auto',
                filter: 'drop-shadow(0 20px 36px rgba(0,0,0,0.75))',
              }}
            >
              <HTMLFlipBook
                key={`compact-book-${menuPages.length}`}
                ref={flipBookRef}
                width={mobileBookWidth}
                height={mobileBookHeight}
                size="fixed"
                minWidth={280}
                maxWidth={380}
                minHeight={480}
                maxHeight={580}
                usePortrait={true}
                maxShadowOpacity={0.45}
                showCover={true}
                mobileScrollSupport={true}
                className="menu-flipbook"
                onFlip={handlePageChange}
              >
                {menuPages.map((pageData, index) => (
                  <Page key={index} data={pageData} />
                ))}
              </HTMLFlipBook>
            </div>

            <div style={{ width: '100%', maxWidth: '580px', textAlign: 'center', paddingTop: '10px' }}>
              {infoCopy}
            </div>
          </div>
        ) : (
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1200px',
              height: `${Math.round(560 * desktopScale)}px`,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '1200px',
                height: '560px',
                transform: `scale(${desktopScale})`,
                transformOrigin: 'center center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <motion.div
                animate={{
                  x: isOpen ? 0 : -300,
                  y: isOpen ? 0 : -15,
                  scale: isOpen ? 1 : 0.9,
                }}
                transition={{ type: 'spring', stiffness: 80, damping: 20 }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  marginLeft: '-400px',
                  width: '800px',
                  height: '540px',
                  filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.85))',
                  zIndex: 10,
                  cursor: isOpen ? 'default' : 'pointer',
                }}
              >
                <AnimatePresence>
                  {!isOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, x: '-50%' }}
                      animate={{ opacity: 1, scale: 1, x: '-50%' }}
                      exit={{ opacity: 0, scale: 0.8, x: '-50%' }}
                      transition={{ duration: 0.3 }}
                      style={{
                        position: 'absolute',
                        left: '75%',
                        bottom: '26px',
                        zIndex: 20,
                        pointerEvents: 'none',
                        backgroundColor: 'var(--color-saffron-gold)',
                        color: 'var(--color-charred-clove)',
                        padding: '7px 14px',
                        borderRadius: '30px',
                        fontFamily: 'var(--font-graphikx)',
                        fontSize: '10px',
                        fontWeight: '800',
                        letterSpacing: '0.1em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
                      }}
                    >
                      <span>OPEN MENU BOOK</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isOpen && (
                    <motion.button
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      onClick={closeMenu}
                      style={{
                        position: 'absolute',
                        top: '-48px',
                        right: '0',
                        zIndex: 30,
                        backgroundColor: 'rgba(245, 158, 11, 0.14)',
                        border: 'none',
                        color: 'var(--color-saffron-gold)',
                        padding: '6px 14px',
                        borderRadius: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-graphikx)',
                        fontSize: '10px',
                        fontWeight: '800',
                        letterSpacing: '0.15em',
                      }}
                    >
                      <X size={14} />
                      CLOSE MENU
                    </motion.button>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isOpen && safeCurrentPage < menuPages.length - 1 && (
                    <motion.button
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      onClick={flipNext}
                      style={{
                        position: 'absolute',
                        right: '-70px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 30,
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: 'rgba(245, 158, 11, 0.55)',
                        cursor: 'pointer',
                        padding: '10px',
                      }}
                    >
                      <ChevronRight size={50} strokeWidth={1.5} />
                    </motion.button>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isOpen && (
                    <motion.button
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      onClick={flipPrev}
                      style={{
                        position: 'absolute',
                        left: '-70px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 30,
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: 'rgba(245, 158, 11, 0.55)',
                        cursor: 'pointer',
                        padding: '10px',
                      }}
                    >
                      <ChevronLeft size={50} strokeWidth={1.5} />
                    </motion.button>
                  )}
                </AnimatePresence>

                <HTMLFlipBook
                  key={`desktop-book-${menuPages.length}`}
                  ref={flipBookRef}
                  width={400}
                  height={540}
                  size="stretch"
                  minWidth={300}
                  maxWidth={400}
                  minHeight={400}
                  maxHeight={540}
                  usePortrait={false}
                  maxShadowOpacity={0.5}
                  showCover={true}
                  mobileScrollSupport={true}
                  className="menu-flipbook"
                  onFlip={handlePageChange}
                >
                  {menuPages.map((pageData, index) => (
                    <Page key={index} data={pageData} />
                  ))}
                </HTMLFlipBook>
              </motion.div>

              <AnimatePresence>
                {!isOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    style={{ position: 'absolute', right: '2%', width: '500px', zIndex: 1 }}
                  >
                    {infoCopy}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </section>
      )}
    </>
  );
};

export default Menu;
