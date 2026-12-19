import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import DishActionButtons from '../components/DishActionButtons';
import { useOrder } from '../context/useOrder';
import { useAdmin } from '../context/useAdmin';
import { getEffectiveDishPrice } from '../data/menuData';

const About = () => {
  const { itemCountById } = useOrder();
  const { publicCategories, resolveDishPhoto, resolveDishById, resolveCategoryMeta } = useAdmin();
  const [itemsPerView, setItemsPerView] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragStartX, setDragStartX] = useState(null);

  const menuSlides = useMemo(() => {
    const entries = publicCategories.flatMap((cat) =>
      cat.items.map((item) => {
        const effectivePrice = getEffectiveDishPrice(item);
        return {
          id: item.id,
          categoryId: cat.id,
          title: item.name,
          price: `₹ ${effectivePrice}`,
          numericPrice: effectivePrice,
          img: item.image || resolveDishPhoto(item.id, cat.id),
          featured: Boolean(item.featured),
        };
      })
    );
    const featured = entries.filter((e) => e.featured);
    const others = entries.filter((e) => !e.featured);
    return [...featured, ...others].slice(0, 5);
  }, [publicCategories, resolveDishPhoto]);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth <= 768) {
        setItemsPerView(1);
      } else {
        setItemsPerView(3);
      }
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const isMobileApp = itemsPerView === 1;

  const totalSlides = menuSlides.length;
  const maxIndex = Math.max(0, totalSlides - 1);
  const safeIndex = Math.min(activeIndex, maxIndex);
  const displaySlides =
    totalSlides === 0
      ? []
      : itemsPerView === 3 && totalSlides >= 3
        ? [menuSlides[totalSlides - 1], ...menuSlides, menuSlides[0]]
        : menuSlides;

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  if (isMobileApp) {
    return (
      <>
        <div className="watermark-bg"></div>
        <section className="mobile-app-page" aria-label="About Al-Riz">
          <div className="mobile-app-page-header">
            <div>
              <div className="mobile-app-page-subtitle">Newly Opening • Pollachi, TN</div>
              <h1 className="mobile-app-page-title">House of Al-Riz</h1>
            </div>
            <Link to="/menu" className="mobile-app-pill-btn is-gold">
              Menu <ArrowRight size={14} />
            </Link>
          </div>

          {/* Story Hero App Card */}
          <div className="mobile-app-surface-card" style={{ marginBottom: '18px' }}>
            <div
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                borderRadius: '16px',
                overflow: 'hidden',
                marginBottom: '14px',
              }}
            >
              <img
                src="/parotta.jpg"
                alt="Al-Riz Tawa Parotta and Chicken Gravy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-salmond)',
                fontSize: '25px',
                color: '#FFFFFF',
                fontWeight: '700',
                letterSpacing: '0.02em',
                lineHeight: '1.15',
                margin: '0 0 8px',
              }}
            >
              From Whole Spices to{' '}
              <span style={{ color: 'var(--color-saffron-gold)' }}>Steaming Plates.</span>
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-graphikx)',
                fontSize: '13px',
                color: 'var(--color-muted-cream)',
                lineHeight: '1.6',
                margin: '0 0 14px',
              }}
            >
              Newly opening in Pollachi — serving wood-fired Chicken Biryani, hand-beaten Tawa Parotta, thick Chicken Gravy, crispy Chicken 65, and chilled Saffron Clay-Pot Phirni made fresh daily.
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link to="/book" className="mobile-app-pill-btn is-gold" style={{ flex: 1 }}>
                Book Orders
              </Link>
              <a href="tel:+916379074068" className="mobile-app-pill-btn" style={{ flex: 1 }}>
                <Phone size={14} /> Call Kitchen
              </a>
            </div>
          </div>

          {/* 2-Column Kitchen Highlights */}
          <div className="mobile-app-info-grid">
            <div className="mobile-app-info-tile">
              <div
                style={{
                  fontFamily: 'var(--font-salmond)',
                  fontSize: '26px',
                  color: 'var(--color-saffron-gold)',
                  lineHeight: 1,
                }}
              >
                NEWLY OPEN
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', fontWeight: '500' }}>
                Pollachi, Tamil Nadu
              </div>
            </div>

            <div className="mobile-app-info-tile">
              <div
                style={{
                  fontFamily: 'var(--font-salmond)',
                  fontSize: '26px',
                  color: 'var(--color-saffron-gold)',
                  lineHeight: 1,
                }}
              >
                2x DAILY
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', fontWeight: '500' }}>
                Fresh Dum Batches (11 AM &amp; 7 PM)
              </div>
            </div>
          </div>

          {/* Swipeable Signature Dishes */}
          <div className="mobile-app-trending-header">
            <div className="mobile-app-trending-title-wrap">
              <h2 className="mobile-app-trending-title">Signature Dishes</h2>
              <span className="mobile-app-trending-badge">{menuSlides.length}</span>
            </div>
            <Link to="/menu" className="mobile-app-see-all">
              See All
            </Link>
          </div>

          <div className="mobile-app-carousel">
            {menuSlides.map((slide) => {
              const resolved = resolveDishById(slide.id, slide.categoryId);
              const menuItem = resolved?.item || {
                id: slide.id,
                name: slide.title,
                desc: '',
                price: slide.numericPrice,
                image: slide.img,
              };
              const categoryMeta = resolved?.category || resolveCategoryMeta(slide.categoryId);
              const countInCart = itemCountById[menuItem.id] || 0;

              return (
                <article
                  key={slide.title}
                  className="mobile-app-dish-card"
                  style={{ cursor: 'default' }}
                >
                  <div className="mobile-app-dish-top" style={{ justifyContent: 'space-between', gap: '8px' }}>
                    <h3 className="mobile-app-dish-name" style={{ margin: 0 }}>{slide.title}</h3>
                    <span
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '18px',
                        fontWeight: '700',
                        color: 'var(--color-turmeric-glow)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ₹ {getEffectiveDishPrice(menuItem)}
                    </span>
                  </div>
                  <div className="mobile-app-dish-img-wrap" style={{ position: 'relative' }}>
                    <img src={slide.img} alt={slide.title} draggable={false} />
                    {countInCart > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          backgroundColor: 'var(--color-saffron-gold)',
                          color: 'var(--color-charred-clove)',
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '2px 8px',
                          borderRadius: '9999px',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
                        }}
                      >
                        ×{countInCart}
                      </span>
                    )}
                  </div>
                  <DishActionButtons
                    item={menuItem}
                    categoryId={categoryMeta.id}
                    categoryTitle={categoryMeta.title}
                    categoryImage={categoryMeta.image}
                  />
                </article>
              );
            })}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="watermark-bg"></div>

      {/* Hero Section */}
      <section className="about-container" style={{ paddingTop: 'clamp(96px, 14vw, 115px)', paddingBottom: '28px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-eyebrow" style={{ color: 'var(--color-saffron-gold)', letterSpacing: '0.2em', fontSize: '14px', fontWeight: '700', marginBottom: '16px' }}>
            NEWLY OPENING IN POLLACHI • BIRYANI BRINGS BACK MEMORIES
          </div>
          <h1 className="text-display" style={{ fontSize: 'clamp(46px, 9vw, 112px)', lineHeight: '1', color: 'var(--color-saffron-gold)', marginBottom: '26px' }}>
            THE HOUSE OF <span style={{ color: '#FFF' }}>AL-RIZ</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-graphikx)', fontSize: '17px', color: 'var(--color-muted-cream)', maxWidth: '760px', margin: '0 auto', lineHeight: '1.7' }}>
            Al-Riz Biriyani is newly opening in Pollachi! From slow-sealed Chicken Biryani fragrant with green elachi and cinnamon to iron-tawa Parotta, thick Chicken Gravy, crispy Chicken 65, and chilled Clay-Pot Phirni — welcome to Pollachi&apos;s newest feast destination.
          </p>
        </motion.div>
      </section>

      <div className="about-container">
        <div className="dotted-divider"></div>
      </div>

      {/* Kitchen Craft Story Section */}
      <section className="about-container" style={{ paddingTop: '16px', paddingBottom: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '40px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="text-eyebrow" style={{ color: 'var(--color-saffron-gold)', letterSpacing: '0.2em', fontWeight: '700', marginBottom: '14px' }}>
              NEWLY OPENING IN POLLACHI • OUR KITCHEN CRAFT
            </div>
            <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: 'clamp(36px, 4.5vw, 56px)', color: '#FFF', marginBottom: '24px', lineHeight: '1.12', letterSpacing: '0.01em', fontWeight: '700' }}>
              From Whole Spices to{' '}
              <span style={{ color: 'var(--color-saffron-gold)' }}>Steaming Plates.</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-graphikx)', color: '#F2E8DF', fontSize: '15.5px', lineHeight: '1.8', marginBottom: '20px' }}>
              Every morning in our newly opening Pollachi kitchen, whole green cardamom (elachi), star anise, cinnamon sticks, cloves, and shallots are dry-roasted fresh before entering our brass dum handis for signature Chicken Biryani.
            </p>
            <p style={{ fontFamily: 'var(--font-graphikx)', color: '#F2E8DF', fontSize: '15.5px', lineHeight: '1.8', marginBottom: '30px' }}>
              By evening, our tawa masters hand-stretch golden Parotta layers paired with thick Chettinad &amp; pepper Chicken Gravy, fiery crispy Chicken 65, and chilled Saffron Clay-Pot Phirni — served with generous Tamil Nadu warmth.
            </p>

            <div style={{ display: 'flex', gap: '36px', flexWrap: 'wrap', marginBottom: '32px' }}>
              <div style={{ borderLeft: '2px solid var(--color-saffron-gold)', paddingLeft: '16px' }}>
                <div className="text-display" style={{ fontSize: '38px', color: 'var(--color-saffron-gold)', lineHeight: '1', marginBottom: '4px' }}>NEWLY OPEN</div>
                <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', letterSpacing: '0.1em', fontWeight: '500' }}>NOW OPENING IN POLLACHI</div>
              </div>
              <div style={{ borderLeft: '2px solid var(--color-saffron-gold)', paddingLeft: '16px' }}>
                <div className="text-display" style={{ fontSize: '38px', color: 'var(--color-saffron-gold)', lineHeight: '1', marginBottom: '4px' }}>2x DAILY</div>
                <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', letterSpacing: '0.1em', fontWeight: '500' }}>FRESH DUM BATCHES (11 AM &amp; 7 PM)</div>
              </div>
              <div style={{ borderLeft: '2px solid var(--color-saffron-gold)', paddingLeft: '16px' }}>
                <div className="text-display" style={{ fontSize: '38px', color: 'var(--color-saffron-gold)', lineHeight: '1', marginBottom: '4px' }}>100%</div>
                <div style={{ fontSize: '12px', color: 'var(--color-muted-cream)', letterSpacing: '0.1em', fontWeight: '500' }}>FRESHLY ROASTED SPICE MASALA</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link to="/menu" className="btn-primary">EXPLORE OUR MENU</Link>
              <a
                href="tel:+916379074068"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: 'var(--color-surface-glass)',
                  color: 'var(--color-saffron-gold)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: '600',
                }}
              >
                <Phone size={14} /> +91 63790 74068
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div style={{ borderRadius: '24px' }}>
              <img
                src="/parotta.jpg"
                alt="Al-Riz Tawa Parotta and Chicken Gravy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="about-container">
        <div className="dotted-divider"></div>
      </div>

      {/* Why Pollachi Chooses Al-Riz — Menu Carousel */}
      <section className="about-container" style={{ paddingTop: '16px', paddingBottom: '36px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            marginBottom: '24px',
          }}
        >
          <div>
            <div className="text-eyebrow" style={{ color: 'var(--color-saffron-gold)', letterSpacing: '0.2em', fontWeight: '700', marginBottom: '12px' }}>
              NEWLY OPENING IN POLLACHI • OUR SIGNATURE MENU
            </div>
            <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: 'clamp(36px, 4.8vw, 58px)', lineHeight: '1.12', letterSpacing: '0.01em', color: '#FFFFFF', fontWeight: '700' }}>
              Pollachi&apos;s Favourites at{' '}
              <span style={{ color: 'var(--color-saffron-gold)' }}>Al-Riz.</span>
            </h2>
          </div>

          <Link
            to="/menu"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--color-saffron-gold)',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: '600',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              borderBottom: '1px solid var(--color-gold-border)',
              paddingBottom: '6px',
            }}
          >
            View Full Menu <ArrowRight size={15} />
          </Link>
        </div>

        {/* Owl-Style Sliding Carousel Wrapper */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ position: 'relative' }}
        >
          <button
            type="button"
            aria-label="Previous dish"
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: itemsPerView === 1 ? '6px' : '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              width: itemsPerView === 1 ? '38px' : '44px',
              height: itemsPerView === 1 ? '38px' : '44px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-saffron-gold)',
              border: 'none',
              color: 'var(--color-charred-clove)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5)',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next dish"
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: itemsPerView === 1 ? '6px' : '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 20,
              width: itemsPerView === 1 ? '38px' : '44px',
              height: itemsPerView === 1 ? '38px' : '44px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-saffron-gold)',
              border: 'none',
              color: 'var(--color-charred-clove)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5)',
            }}
          >
            <ChevronRight size={20} />
          </button>

          {/* Owl-Style Sliding Carousel Stage */}
          <div
            onPointerDown={(e) => setDragStartX(e.clientX)}
            onPointerUp={(e) => {
              if (dragStartX === null) return;
              const delta = e.clientX - dragStartX;
              if (delta < -40) handleNext();
              if (delta > 40) handlePrev();
              setDragStartX(null);
            }}
            style={{
              overflow: 'hidden',
              padding: '16px 0',
              cursor: 'grab',
              userSelect: 'none',
            }}
          >
            <motion.div
              animate={{ x: `-${(safeIndex * 100) / Math.max(displaySlides.length, 1)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: `${(Math.max(displaySlides.length, 1) / itemsPerView) * 100}%`,
              }}
            >
              {displaySlides.map((item, slideIdx) => {
                const centerIdx =
                  itemsPerView === 3 && totalSlides >= 3 ? safeIndex + 1 : safeIndex;
                const isCenter = slideIdx === centerIdx;
                return (
                  <div
                    key={`${item.title}-${slideIdx}`}
                    onClick={() => {
                      if (itemsPerView === 3 && totalSlides >= 3) {
                        if (slideIdx === safeIndex) handlePrev();
                        if (slideIdx === safeIndex + 2) handleNext();
                      }
                    }}
                    style={{
                      width: `${100 / Math.max(displaySlides.length, 1)}%`,
                      padding: '0',
                      position: 'relative',
                      zIndex: isCenter ? 10 : 5,
                      boxSizing: 'border-box',
                      cursor: isCenter ? 'grab' : 'pointer',
                    }}
                  >
                    <motion.div
                      animate={{
                        scale: itemsPerView === 1 ? 1 : (isCenter ? 0.9 : 0.7),
                      }}
                      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        margin: itemsPerView === 3 ? '0 -34px' : '0',
                        transformOrigin: 'center center',
                      }}
                    >
                      <div
                        style={{
                          position: 'relative',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          height: itemsPerView === 1 ? 'clamp(260px, 68vw, 380px)' : '450px',
                          boxShadow: isCenter
                            ? '0 26px 52px rgba(0, 0, 0, 0.58)'
                            : '0 14px 28px rgba(0, 0, 0, 0.35)',
                        }}
                      >
                        {(itemCountById[item.id] || 0) > 0 && (
                          <span
                            style={{
                              position: 'absolute',
                              top: '12px',
                              right: '12px',
                              zIndex: 4,
                              backgroundColor: 'var(--color-saffron-gold)',
                              color: 'var(--color-charred-clove)',
                              fontSize: '12px',
                              fontWeight: '700',
                              padding: '3px 10px',
                              borderRadius: '9999px',
                              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.4)',
                            }}
                          >
                            ×{itemCountById[item.id]}
                          </span>
                        )}
                        <motion.img
                          animate={{ opacity: isCenter ? 1 : 0.9 }}
                          transition={{ duration: 0.3 }}
                          src={item.img}
                          alt={item.title}
                          draggable={false}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: '10px',
                          marginTop: '18px',
                        }}
                      >
                        <h3
                          style={{
                            fontFamily: 'var(--font-salmond)',
                            fontSize: '26px',
                            color: '#FFFFFF',
                            fontWeight: '700',
                            letterSpacing: '0.02em',
                            margin: 0,
                            lineHeight: '1.2',
                            textAlign: 'center',
                            width: '100%',
                          }}
                        >
                          {item.title}
                        </h3>
                        {(() => {
                          const resolved = resolveDishById(item.id, item.categoryId);
                          const menuItem = resolved?.item || {
                            id: item.id,
                            name: item.title,
                            desc: '',
                            price: item.numericPrice,
                            image: item.img,
                          };
                          const categoryMeta = resolved?.category || resolveCategoryMeta(item.categoryId);

                          return (
                            <>
                              <div
                                style={{
                                  fontFamily: 'var(--font-salmond)',
                                  fontSize: '22px',
                                  fontWeight: '700',
                                  color: 'var(--color-saffron-gold)',
                                }}
                              >
                                ₹ {getEffectiveDishPrice(menuItem)}
                              </div>
                              <div
                                style={{ width: '100%', maxWidth: '240px' }}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <DishActionButtons
                                  item={menuItem}
                                  categoryId={categoryMeta.id}
                                  categoryTitle={categoryMeta.title}
                                  categoryImage={categoryMeta.image}
                                  variant="platter"
                                />
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div >
      </section >
    </>
  );
};

export default About;
