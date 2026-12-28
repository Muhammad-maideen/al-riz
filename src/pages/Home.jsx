import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin, Flame, Search, Bell, X } from 'lucide-react';
import DishGridCard from '../components/DishGridCard';
import DishActionButtons from '../components/DishActionButtons';
import { useOrder } from '../context/useOrder';
import { useAdmin } from '../context/useAdmin';
import { getEffectiveDishPrice, hasDishOffer } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

const HOUSE_HIGHLIGHTS = [
  {
    img: '/biryani-hero.jpg',
    tag: 'BATCHES AT 11 AM & 7 PM',
    title: 'Chicken Biriyani',
    caption: 'Unsealed piping hot twice daily for maximum saffron & spice aroma.',
  },
  {
    img: '/beef-biriyani.jpg',
    tag: 'SLOW-BRAISED DUM',
    title: 'Beef Biriyani',
    caption: 'Tender spiced beef folded into aromatic ghee-kissed dum rice.',
  },
  {
    img: '/chicken-kothu-parotta.jpg',
    tag: 'EVENING TAWA SPECIAL',
    title: 'Parotta & Kothu',
    caption: 'Flaky parotta, mutta parotta, chicken parotta & beef kothu made to order.',
  },
  {
    img: '/chicken-65.jpg',
    tag: 'CROWD FAVOURITE',
    title: 'Chicken 65 & Chukka',
    caption: 'Crispy Chicken 65, pepper Chicken Chukka, Beef Chilly & Beef Chukka.',
  },
  {
    img: '/dosa-dish.jpg',
    tag: 'TAWA & STEAMER',
    title: 'Dosa, Idly & Appam',
    caption: 'Crisp dosa, soft idly, lacy appam, muttai appam, omlette & off boil.',
  },
];

const SPECIALS_ROW_1 = [
  { img: '/biryani-hero.jpg', alt: 'Chicken Biriyani' },
  { img: '/parotta.jpg', alt: 'Parotta' },
  { img: '/beef-chilly.jpg', alt: 'Beef Chilly & Chukka' },
  { img: '/chicken-65.jpg', alt: 'Chicken 65' },
  { img: '/chicken-gravy.jpg', alt: 'Chicken Gravy' },
];

const SPECIALS_ROW_2 = [
  { img: '/dosa-dish.jpg', alt: 'Dosa' },
  { img: '/beef-biriyani.jpg', alt: 'Beef Biriyani' },
  { img: '/idly-dish.jpg', alt: 'Idly' },
  { img: '/muttai-appam.jpg', alt: 'Appam & Muttai Appam' },
  { img: '/chicken-kothu-parotta.jpg', alt: 'Mutta & Chicken Parotta' },
];

const MOBILE_CATEGORY_TIME = {
  biryani: '15 min',
  parotta: '10 min',
  starters: '12 min',
  gravy: '15 min',
  tiffin: '10 min',
  eggs: '8 min',
};

const FLOATING_SPICES = [
  {
    id: 'mint-top-left',
    src: '/spice-mint.png',
    alt: 'Fresh Mint Leaves',
    style: { top: '-36px', left: '5%', width: '62px', zIndex: 5 },
    initRot: -16,
    outerX: -28,
    outerY: -22,
    outerRot: -30,
    floatY: -8,
    floatRot: 6,
    dur: 3.1,
  },
  {
    id: 'lemon-top-center',
    src: '/spice-lemon.png',
    alt: 'Fresh Lemon Slice',
    style: { top: '-42px', right: '25%', width: '66px', zIndex: 6 },
    initRot: -48,
    outerX: 0,
    outerY: -26,
    outerRot: -62,
    floatY: -9,
    floatRot: -5,
    dur: 2.8,
  },
  {
    id: 'cinnamon-top-right',
    src: '/spice-cinnamon-cardamom.png',
    alt: 'Cinnamon Sticks and Cardamom Pods',
    style: { top: '-26px', right: '1%', width: '90px', zIndex: 5 },
    initRot: -10,
    outerX: 22,
    outerY: -20,
    outerRot: 8,
    floatY: -7,
    floatRot: 5,
    dur: 3.4,
  },
  {
    id: 'tomato-mid-left',
    src: '/spice-tomato.png',
    alt: 'Fresh Tomato Slice',
    style: { top: '34%', left: '-7%', width: '64px', zIndex: 5 },
    initRot: -18,
    outerX: -32,
    outerY: -6,
    outerRot: -34,
    floatY: -8,
    floatRot: 6,
    dur: 3.0,
  },
  {
    id: 'onion-mid-right',
    src: '/spice-onion.png',
    alt: 'Fresh Red Onion Slices',
    style: { top: '32%', right: '-5%', width: '70px', zIndex: 5 },
    initRot: 14,
    outerX: 26,
    outerY: -6,
    outerRot: 30,
    floatY: 8,
    floatRot: -6,
    dur: 3.25,
  },
  {
    id: 'cardamom-bottom-left',
    src: '/spice-cardamom.png',
    alt: 'Green Cardamom (Elachi)',
    style: { bottom: '10px', left: '0%', width: '60px', zIndex: 5 },
    initRot: -12,
    outerX: -28,
    outerY: 22,
    outerRot: -28,
    floatY: 8,
    floatRot: -7,
    dur: 3.0,
  },
  {
    id: 'cardamom-bottom-right',
    src: '/spice-cardamom.png',
    alt: 'Green Cardamom Elachi Pods',
    style: { bottom: '8px', right: '2%', width: '56px', zIndex: 5 },
    initRot: 18,
    outerX: 22,
    outerY: 20,
    outerRot: 34,
    floatY: 8,
    floatRot: 6,
    dur: 3.2,
  },
];

const HOT_STEAM_WISPS = [
  { id: 'steam-1', left: '16%', top: '20%', width: 88, height: 180, swayX: -24, riseY: -165, dur: 2.9, delay: 0.0, rot: -14 },
  { id: 'steam-2', left: '30%', top: '14%', width: 105, height: 210, swayX: 22, riseY: -205, dur: 3.4, delay: 0.45, rot: 12 },
  { id: 'steam-3', left: '44%', top: '12%', width: 112, height: 220, swayX: -18, riseY: -215, dur: 3.7, delay: 0.9, rot: -10 },
  { id: 'steam-4', left: '58%', top: '16%', width: 96, height: 190, swayX: 24, riseY: -185, dur: 3.1, delay: 0.25, rot: 15 },
  { id: 'steam-5', left: '24%', top: '22%', width: 98, height: 195, swayX: 16, riseY: -190, dur: 3.9, delay: 1.4, rot: 8 },
  { id: 'steam-6', left: '48%', top: '20%', width: 104, height: 205, swayX: -20, riseY: -195, dur: 3.5, delay: 1.85, rot: -12 },
  { id: 'steam-7', left: '36%', top: '24%', width: 116, height: 200, swayX: 14, riseY: -175, dur: 4.1, delay: 2.25, rot: 9 },
  { id: 'steam-8', left: '64%', top: '22%', width: 84, height: 170, swayX: 20, riseY: -155, dur: 3.2, delay: 1.15, rot: 13 },
];

const CARBON_EMBERS = [
  { id: 'c1', left: '14%', bottom: '12%', size: 6, dur: 3.4, delay: 0.0, drift: -18 },
  { id: 'c2', left: '28%', bottom: '8%', size: 4, dur: 4.1, delay: 0.5, drift: 14 },
  { id: 'c3', left: '42%', bottom: '14%', size: 7, dur: 3.8, delay: 1.1, drift: -12 },
  { id: 'c4', left: '56%', bottom: '10%', size: 5, dur: 3.2, delay: 0.3, drift: 20 },
  { id: 'c5', left: '70%', bottom: '16%', size: 6, dur: 4.3, delay: 0.9, drift: -16 },
  { id: 'c6', left: '84%', bottom: '12%', size: 4, dur: 3.6, delay: 1.4, drift: 12 },
  { id: 'c7', left: '22%', bottom: '26%', size: 5, dur: 3.9, delay: 0.7, drift: 15 },
  { id: 'c8', left: '64%', bottom: '24%', size: 5, dur: 3.5, delay: 1.7, drift: -14 },
];

const MobileOwlCarousel = ({ items, renderItem, autoPlay = false, labelPrefix = 'slide', visibleCount = 2 }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartX = useRef(null);

  const maxIndex = Math.max(0, items.length - visibleCount);
  const safeIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    if (!autoPlay || isPaused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, maxIndex]);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div
      className="mobile-owl-carousel"
      onTouchStart={() => setIsPaused(true)}
      style={{ position: 'relative', width: '100%' }}
    >
      <div
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const delta = e.clientX - dragStartX.current;
          if (delta < -35) handleNext();
          if (delta > 35) handlePrev();
          dragStartX.current = null;
        }}
        style={{
          overflow: 'hidden',
          width: '100%',
          touchAction: 'pan-y',
          userSelect: 'none',
          paddingTop: '4px',
        }}
      >
        <motion.div
          animate={{ x: `-${(safeIndex * 100) / items.length}%` }}
          transition={{ type: 'spring', stiffness: 210, damping: 26 }}
          style={{
            display: 'flex',
            alignItems: 'stretch',
            width: `${(items.length / visibleCount) * 100}%`,
            willChange: 'transform',
          }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id || `${labelPrefix}-${idx}`}
              style={{
                width: `${100 / items.length}%`,
                padding: '0 6px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {renderItem(item, idx)}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Pagination Dots */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '7px',
          marginTop: '16px',
        }}
      >
        {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
          const active = dotIdx === safeIndex;
          return (
            <button
              key={dotIdx}
              type="button"
              aria-label={`Go to ${labelPrefix} ${dotIdx + 1}`}
              onClick={() => {
                setIsPaused(true);
                setActiveIndex(dotIdx);
              }}
              style={{
                width: active ? '20px' : '7px',
                height: '7px',
                borderRadius: '9999px',
                border: 'none',
                padding: 0,
                backgroundColor: active
                  ? 'var(--color-saffron-gold)'
                  : 'rgba(242, 210, 114, 0.32)',
                cursor: 'pointer',
                transition: 'width 0.25s ease, background-color 0.25s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const MobileAppHero = () => {
  const { itemCountById } = useOrder();
  const {
    publicCategories,
    publicCategoryTabs,
    resolveDishPhoto,
    resolveDishById,
    resolveCategoryMeta,
  } = useAdmin();
  const carouselRef = useRef(null);
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showBatchAlert, setShowBatchAlert] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const effectiveCategory = useMemo(
    () =>
      activeCategory === 'all' || publicCategories.some((c) => c.id === activeCategory)
        ? activeCategory
        : 'all',
    [activeCategory, publicCategories]
  );

  const allRelatedProducts = useMemo(
    () =>
      publicCategories.flatMap((category) =>
        category.items.map((item) => {
          const effectivePrice = getEffectiveDishPrice(item);
          return {
            id: item.id,
            title: item.name,
            categoryId: category.id,
            price: item.price,
            offerPrice: item.offerPrice ?? null,
            featured: Boolean(item.featured),
            customPortions: item.customPortions,
            meta: `₹ ${effectivePrice} • ${MOBILE_CATEGORY_TIME[category.id] || '15 min'}`,
            img: item.image || resolveDishPhoto(item.id, category.id),
            desc: item.desc || '',
          };
        })
      ),
    [publicCategories, resolveDishPhoto]
  );

  const filteredListProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return allRelatedProducts.filter((item) => {
      const matchesCategory =
        effectiveCategory === 'all' || item.categoryId === effectiveCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [effectiveCategory, searchText, allRelatedProducts]);

  const displayedProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (effectiveCategory === 'all' && !query) {
      const featured = allRelatedProducts.filter((p) => p.featured);
      return featured.length > 0 ? featured : allRelatedProducts.slice(0, 8);
    }

    return filteredListProducts;
  }, [effectiveCategory, searchText, allRelatedProducts, filteredListProducts]);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [effectiveCategory, searchText]);

  const handleCategorySelect = (catId) => {
    setActiveCategory(catId);
    setActiveSlide(0);
  };

  const handleSearchChange = (value) => {
    setSearchText(value);
    setActiveSlide(0);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || displayedProducts.length <= 1) return;
    const step = el.clientWidth * 0.82 + 14;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(displayedProducts.length - 1, idx)));
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.82 + 14;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  return (
    <section className="mobile-app-hero" aria-label="Mobile dish discovery">

      {/* Search Bar & Notification Bell */}
      <div className="mobile-app-search-row">
        <div className="mobile-app-search-box">
          <Search size={18} color="var(--color-saffron-gold)" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search biryani, parotta, 65, phirni..."
            aria-label="Search signature dishes"
            className="mobile-app-search-input"
          />
          {searchText && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => handleSearchChange('')}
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

        <button
          type="button"
          aria-label="Fresh dum batch timings"
          onClick={() => setShowBatchAlert((prev) => !prev)}
          className="mobile-app-bell-btn"
        >
          <Bell size={19} />
        </button>
      </div>

      {showBatchAlert && (
        <div
          style={{
            marginBottom: '14px',
            padding: '10px 14px',
            borderRadius: '14px',
            backgroundColor: 'var(--color-dark-clove)',
            color: 'var(--color-muted-cream)',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            Newly Opening in Pollachi • Dum: <strong style={{ color: 'var(--color-saffron-gold)' }}>11 AM &amp; 7 PM</strong>
          </span>
          <Link
            to="/book"
            style={{
              color: 'var(--color-saffron-gold)',
              fontWeight: '700',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Order
          </Link>
        </div>
      )}

      {/* 3-Slide Gold Offer Banner Carousel (1 per screen) */}
      <div style={{ marginBottom: '16px' }}>
        <MobileOwlCarousel
          autoPlay
          visibleCount={1}
          labelPrefix="promo"
          items={[
            {
              badge: 'SPECIAL OFFER',
              title: 'Buy 2 Biryani, Get 1 Free!',
              subtitle: 'Alriz Dum Biryani • Limited Time',
              cta: 'Order Now',
              img: '/biryani-hero.jpg',
              to: '/menu',
            },
            {
              badge: 'EVENING COMBO',
              title: 'Parotta & Gravy Combo',
              subtitle: 'Fresh Tawa Parotta + Chicken Gravy',
              cta: 'View Menu',
              img: '/chicken-kothu-parotta.jpg',
              to: '/menu',
            },
            {
              badge: 'FREE DELIVERY',
              title: 'Free Delivery Around 5 km',
              subtitle: 'Hot & Crispy Chicken 65 & More',
              cta: 'Explore',
              img: '/chicken-65.jpg',
              to: '/menu',
            },
          ]}
          renderItem={(slide) => (
            <Link
              to={slide.to}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #1F1504 0%, #3E2A09 55%, #6A4912 100%)',
                border: '1.5px solid var(--color-saffron-gold)',
                textDecoration: 'none',
                boxShadow: '0 10px 24px rgba(212, 168, 83, 0.22)',
                overflow: 'hidden',
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-saffron-gold)',
                    color: '#061B0F',
                    fontSize: '10px',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    marginBottom: '6px',
                  }}
                >
                  {slide.badge}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#FFFFFF', lineHeight: 1.2, marginBottom: '4px' }}>
                  {slide.title}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--color-saffron-gold)', fontWeight: '600', marginBottom: '10px' }}>
                  {slide.subtitle}
                </div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(212, 168, 83, 0.18)',
                    border: '1px solid var(--color-saffron-gold)',
                    color: 'var(--color-saffron-gold)',
                    fontSize: '11.5px',
                    fontWeight: '700',
                  }}
                >
                  {slide.cta} →
                </span>
              </div>
              <img
                src={slide.img}
                alt={slide.title}
                style={{
                  width: '96px',
                  height: '96px',
                  objectFit: 'cover',
                  borderRadius: '14px',
                  border: '1.5px solid rgba(212, 168, 83, 0.65)',
                  flexShrink: 0,
                }}
              />
            </Link>
          )}
        />
      </div>

      {/* Horizontal Food Categories Bar */}
      <div className="mobile-app-categories" role="tablist" aria-label="Dish categories">
        {publicCategoryTabs.map((cat) => {
          const isActive = effectiveCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategorySelect(cat.id)}
              className={`mobile-app-cat-btn${isActive ? ' is-active' : ''}`}
            >
              <div className="mobile-app-cat-tile">
                <img src={cat.img} alt={cat.label} draggable={false} />
              </div>
              <span className="mobile-app-cat-label">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Trending Products Header */}
      <div className="mobile-app-trending-header">
        <div className="mobile-app-trending-title-wrap">
          <h1 className="mobile-app-trending-title">Trending Products</h1>
          <span className="mobile-app-trending-badge">
            {displayedProducts.length}
          </span>
        </div>
        <Link to="/menu" className="mobile-app-see-all">
          See All
        </Link>
      </div>

      {/* 5 Signature Foods Carousel Slider */}
      {displayedProducts.length === 0 ? (
        <div
          style={{
            padding: '24px 16px',
            borderRadius: '20px',
            backgroundColor: 'var(--color-dark-clove)',
            textAlign: 'center',
            color: 'var(--color-muted-cream)',
            fontSize: '13px',
          }}
        >
          No matching dishes found. Try clearing your search.
        </div>
      ) : (
        <>
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="mobile-app-carousel"
          >
            {displayedProducts.map((dish, idx) => {
              const resolved = resolveDishById(dish.id, dish.categoryId);
              const menuItem = resolved?.item || {
                id: dish.id,
                name: dish.title,
                desc: dish.desc || '',
                price: dish.price || 180,
                offerPrice: dish.offerPrice ?? null,
                image: dish.img,
                customPortions: dish.customPortions,
              };
              const categoryMeta = resolved?.category || resolveCategoryMeta(dish.categoryId);
              const countInCart = itemCountById[menuItem.id] || 0;

              return (
                <article
                  key={dish.id}
                  className="mobile-app-dish-card"
                  style={{ cursor: 'default' }}
                >
                  <div className="mobile-app-dish-top" style={{ justifyContent: 'space-between', gap: '8px' }}>
                    <h2 className="mobile-app-dish-name" style={{ margin: 0 }}>{dish.title}</h2>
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
                    <img
                      src={dish.img}
                      alt={dish.title}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding={idx === 0 ? 'sync' : 'async'}
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      draggable={false}
                    />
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

          {displayedProducts.length > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                marginTop: '12px',
              }}
            >
              {displayedProducts.map((dish, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}: ${dish.title}`}
                    onClick={() => scrollToSlide(idx)}
                    style={{
                      width: active ? '20px' : '6px',
                      height: '6px',
                      borderRadius: '9999px',
                      border: 'none',
                      padding: 0,
                      backgroundColor: active
                        ? 'var(--color-saffron-gold)'
                        : 'rgba(242, 210, 114, 0.28)',
                      cursor: 'pointer',
                      transition: 'width 0.25s ease, background-color 0.25s ease',
                    }}
                  />
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Mobile 2-Column Product List Below Carousel (6 Dishes + More Redirect) */}
      {filteredListProducts.length > 0 && (
        <div className="mobile-app-list-section">
          <div className="mobile-app-trending-header">
            <div className="mobile-app-trending-title-wrap">
              <h2 className="mobile-app-trending-title">Our Menu</h2>
              <span className="mobile-app-trending-badge">
                {Math.min(6, filteredListProducts.length)}
              </span>
            </div>
            <Link to="/book" className="mobile-app-see-all">
              Order All
            </Link>
          </div>

          <div className="mobile-app-product-grid">
            {filteredListProducts.slice(0, 6).map((dish) => (
              <DishGridCard
                key={`grid-${dish.id}`}
                item={{
                  id: dish.id,
                  name: dish.title,
                  desc: dish.desc,
                  price: dish.price,
                  offerPrice: dish.offerPrice,
                }}
                categoryId={dish.categoryId}
                photo={dish.img}
              />
            ))}
          </div>

          {filteredListProducts.length > 6 && (
            <div className="mobile-app-more-wrap">
              <Link to="/menu" className="mobile-app-more-btn">
                More
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

const Home = () => {
  const { itemCountById } = useOrder();
  const { publicCategories, publicDishes, resolveDishPhoto, resolveCategoryMeta } = useAdmin();
  const containerRef = useRef(null);
  const secondSectionRef = useRef(null);
  const dishGroupRef = useRef(null);
  const biryaniRef = useRef(null);
  const specialsRef = useRef(null);
  const row1TrackRef = useRef(null);
  const row2TrackRef = useRef(null);
  const [isMobileCarousel, setIsMobileCarousel] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileCarousel(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useLayoutEffect(() => {
    gsap.ticker.lagSmoothing(500, 33);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Heartbeat / pulse beat animation on the Biryani handi layer
      gsap.to('.biryani-beat-layer', {
        keyframes: [
          { scale: 1.032, duration: 0.22, ease: 'power2.out' },
          { scale: 1, duration: 0.2, ease: 'power2.in' },
          { scale: 1.018, duration: 0.22, ease: 'power2.out' },
          { scale: 1, duration: 0.96, ease: 'sine.inOut' },
        ],
        repeat: -1,
      });

      // Slices ambient float + gentle pulse beat animation
      gsap.utils.toArray('.spice-ambient-img').forEach((el, idx) => {
        const floatY = Number(el.dataset.floatY || -10);
        const floatRot = Number(el.dataset.floatRot || 6);
        const dur = Number(el.dataset.dur || 3);

        gsap.to(el, {
          y: floatY,
          rotation: floatRot,
          scale: 1.07,
          duration: dur,
          delay: idx * 0.12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Carbon ember particles floating upward behind the dish layer
      gsap.utils.toArray('.carbon-ember').forEach((el) => {
        const dur = Number(el.dataset.dur || 3.5);
        const delay = Number(el.dataset.delay || 0);
        const drift = Number(el.dataset.drift || 12);

        gsap.fromTo(
          el,
          { y: 20, x: 0, opacity: 0, scale: 0.7 },
          {
            y: -260,
            x: drift,
            keyframes: [
              { opacity: 0.75, scale: 1.15, duration: dur * 0.35 },
              { opacity: 0, scale: 0.4, duration: dur * 0.65 },
            ],
            duration: dur,
            delay,
            repeat: -1,
            ease: 'power1.out',
          }
        );
      });

      // Hot steam wisps continuously rising above the biryani handi
      gsap.utils.toArray('.hot-steam-wisp').forEach((el) => {
        const dur = Number(el.dataset.dur || 3.5);
        const delay = Number(el.dataset.delay || 0);
        const swayX = Number(el.dataset.swayX || 18);
        const riseY = Number(el.dataset.riseY || -175);
        const rot = Number(el.dataset.rot || 10);

        gsap.fromTo(
          el,
          { y: 18, x: 0, scaleX: 0.7, scaleY: 0.65, opacity: 0, rotation: 0 },
          {
            keyframes: [
              {
                y: riseY * 0.28,
                x: swayX * 0.45,
                scaleX: 1.04,
                scaleY: 1.0,
                opacity: 0.9,
                rotation: rot * 0.5,
                duration: dur * 0.28,
                ease: 'sine.out',
              },
              {
                y: riseY * 0.68,
                x: swayX,
                scaleX: 1.32,
                scaleY: 1.24,
                opacity: 0.62,
                rotation: rot,
                duration: dur * 0.4,
                ease: 'sine.inOut',
              },
              {
                y: riseY,
                x: swayX * 0.55,
                scaleX: 1.6,
                scaleY: 1.45,
                opacity: 0,
                rotation: -rot * 0.5,
                duration: dur * 0.32,
                ease: 'sine.in',
              },
            ],
            repeat: -1,
            delay,
          }
        );
      });

      gsap.to('.hot-steam-rim-glow', {
        opacity: 0.75,
        scale: 1.08,
        y: -8,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const spiceWrappers = gsap.utils.toArray('.spice-scroll-item');
      const mm = gsap.matchMedia();

      mm.add('(min-width: 901px)', () => {
        gsap.set(dishGroupRef.current, { xPercent: 0, yPercent: 6, scale: 1 });
        gsap.set(biryaniRef.current, { rotation: 0 });

        spiceWrappers.forEach((el) => {
          gsap.set(el, {
            x: Number(el.dataset.outerX || 0),
            y: Number(el.dataset.outerY || 0),
            rotation: Number(el.dataset.outerRot || 0),
            scale: 1.16,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            endTrigger: secondSectionRef.current,
            end: 'center center',
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          dishGroupRef.current,
          {
            xPercent: -116,
            yPercent: 2,
            scale: 0.88,
            duration: 1,
            ease: 'sine.inOut',
            force3D: true,
          },
          0
        ).to(
          biryaniRef.current,
          {
            rotation: 7,
            duration: 1,
            ease: 'sine.inOut',
            force3D: true,
          },
          0
        );

        // On scroll down, converge & zoom from outer sides into current settled positions
        spiceWrappers.forEach((el) => {
          tl.fromTo(
            el,
            {
              x: Number(el.dataset.outerX || 0),
              y: Number(el.dataset.outerY || 0),
              rotation: Number(el.dataset.outerRot || 0),
              scale: 1.16,
            },
            {
              x: 0,
              y: 0,
              rotation: Number(el.dataset.initRot || 0),
              scale: 1,
              duration: 1,
              ease: 'sine.out',
              force3D: true,
            },
            0
          );
        });
      });

      mm.add('(max-width: 900px)', () => {
        gsap.set(dishGroupRef.current, { xPercent: 0, yPercent: 0, scale: 1 });
        gsap.set(biryaniRef.current, { rotation: 0 });

        spiceWrappers.forEach((el) => {
          gsap.set(el, {
            x: 0,
            y: 0,
            rotation: Number(el.dataset.initRot || 0),
            scale: 0.92,
          });
        });
      });
    }, containerRef);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const row1 = row1TrackRef.current;
    const row2 = row2TrackRef.current;
    const triggerEl = specialsRef.current;
    if (!row1 || !row2 || !triggerEl) return;

    let row1Start = 0;
    let row1End = 0;
    let row2Start = 0;
    let row2End = 0;

    const measureBounds = () => {
      const viewportW = triggerEl.clientWidth || window.innerWidth;
      const overhang = Math.max(180, Math.round(viewportW * 0.14));

      const w1 = row1.scrollWidth || row1.offsetWidth;
      const maxShift1 = Math.max(0, w1 - viewportW - overhang * 2);
      const travel1 = Math.min(maxShift1, Math.round(w1 * 0.34));
      row1Start = -overhang;
      row1End = -(overhang + travel1);

      const w2 = row2.scrollWidth || row2.offsetWidth;
      const maxShift2 = Math.max(0, w2 - viewportW - overhang * 2);
      const travel2 = Math.min(maxShift2, Math.round(w2 * 0.34));
      row2Start = -(overhang + travel2);
      row2End = -overhang;
    };

    gsap.set([row1, row2], { x: 0, force3D: true });
    const setRow1X = gsap.quickSetter(row1, 'x', 'px');
    const setRow2X = gsap.quickSetter(row2, 'x', 'px');

    const lerp = (a, b, t) => a + (b - a) * t;
    let targetProgress = 0;
    let currentProgress = 0;

    const applyProgress = (p) => {
      setRow1X(lerp(row1Start, row1End, p));
      setRow2X(lerp(row2Start, row2End, p));
    };

    measureBounds();

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top bottom',
      end: 'bottom top',
      onRefresh: (self) => {
        measureBounds();
        targetProgress = self.progress;
        currentProgress = self.progress;
        applyProgress(currentProgress);
      },
      onUpdate: (self) => {
        targetProgress = self.progress;
      },
    });

    targetProgress = st.progress;
    currentProgress = st.progress;
    applyProgress(currentProgress);

    const tick = (_time, deltaTime) => {
      const dt = Math.min((deltaTime || 16.67) / 1000, 0.05);
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) < 0.0001) {
        if (currentProgress !== targetProgress) {
          currentProgress = targetProgress;
          applyProgress(currentProgress);
        }
        return;
      }

      const alpha = 1 - Math.exp(-9 * dt);
      currentProgress += diff * alpha;
      applyProgress(currentProgress);
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, []);

  const dynamicSpecialsRow1 = useMemo(() => {
    if (!publicDishes.length) return SPECIALS_ROW_1;
    const slice = publicDishes.slice(0, Math.ceil(publicDishes.length / 2));
    return slice.map((dish) => ({
      img: dish.image || resolveDishPhoto(dish.id, dish.categoryId),
      alt: dish.name,
    }));
  }, [publicDishes, resolveDishPhoto]);

  const dynamicSpecialsRow2 = useMemo(() => {
    if (!publicDishes.length) return SPECIALS_ROW_2;
    const half = Math.ceil(publicDishes.length / 2);
    const slice = publicDishes.slice(half);
    const source = slice.length > 0 ? slice : publicDishes;
    return source.map((dish) => ({
      img: dish.image || resolveDishPhoto(dish.id, dish.categoryId),
      alt: dish.name,
    }));
  }, [publicDishes, resolveDishPhoto]);

  const dynamicHouseHighlights = useMemo(() => {
    if (!publicDishes.length) return HOUSE_HIGHLIGHTS;
    const featured = publicDishes.filter((d) => d.featured);
    const pool = featured.length >= 5 ? featured : publicDishes;
    return pool.slice(0, 5).map((dish) => ({
      img: dish.image || resolveDishPhoto(dish.id, dish.categoryId),
      tag: dish.tag || 'AL-RIZ SPECIAL',
      title: dish.name,
      caption: dish.desc,
    }));
  }, [publicDishes, resolveDishPhoto]);

  const dynamicSignatureDishes = useMemo(() => {
    const entries = publicCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        id: item.id,
        item,
        category: cat,
        img: item.image || resolveDishPhoto(item.id, cat.id),
      }))
    );
    const featured = entries.filter((e) => e.item.featured);
    const nonFeatured = entries.filter((e) => !e.item.featured);
    return [...featured, ...nonFeatured].slice(0, 5);
  }, [publicCategories, resolveDishPhoto]);

  const renderPlatterCard = (entry, isMobileCard = false) => {
    const menuItem = entry.item;
    const categoryMeta = entry.category || resolveCategoryMeta(entry.category?.id);
    const countInCart = itemCountById[menuItem.id] || 0;

    return (
      <div key={entry.id} className="platter-card" style={{ position: 'relative' }}>
        {countInCart > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '12px',
              right: '14px',
              zIndex: 4,
              backgroundColor: 'var(--color-saffron-gold)',
              color: 'var(--color-charred-clove)',
              fontSize: '11.5px',
              fontWeight: '700',
              padding: '3px 9px',
              borderRadius: '9999px',
              boxShadow: '0 6px 14px rgba(0, 0, 0, 0.35)',
            }}
          >
            ×{countInCart}
          </span>
        )}
        <div className="platter-img-wrap">
          <img
            src={entry.img}
            alt={menuItem.name}
            draggable={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <h3 className="platter-title">
          {menuItem.name}
        </h3>

        <p className="platter-subtitle">
          {categoryMeta.title}{menuItem.tag ? ` • ${menuItem.tag}` : ''}
        </p>

        <div className="platter-price">
          ₹ {getEffectiveDishPrice(menuItem)}
          {hasDishOffer(menuItem) && (
            <span
              style={{
                fontSize: '0.72em',
                color: 'rgba(242, 226, 196, 0.5)',
                textDecoration: 'line-through',
                marginLeft: '8px',
                fontWeight: 500,
              }}
            >
              ₹ {menuItem.price}
            </span>
          )}
        </div>

        <p className="platter-desc">
          {menuItem.desc}
        </p>

        <DishActionButtons
          item={menuItem}
          categoryId={categoryMeta.id}
          categoryTitle={categoryMeta.title}
          categoryImage={categoryMeta.image}
          variant="platter"
          compact={isMobileCard}
        />
      </div>
    );
  };

  return (
    <>
      <div className="watermark-bg"></div>

      {/* Scroll Animation Wrapper */}
      <div ref={containerRef} className="home-scroll-container">
        {/* Mobile-App Hero (Mobile View Only) */}
        <MobileAppHero />

        {/* Sticky floating HD Biryani Handi + Floating Spices */}
        <div className="home-sticky-overlay">
          <div className="home-sticky-box">
            <div ref={dishGroupRef} className="home-dish-group">
              <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
                {/* Carbon Smoky Aura + Rising Ember Particles */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '-14%',
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle, rgba(4, 14, 8, 0.72) 22%, rgba(242, 168, 29, 0.14) 52%, transparent 74%)',
                    filter: 'blur(18px)',
                    zIndex: 0,
                    pointerEvents: 'none',
                  }}
                />

                {CARBON_EMBERS.map((ember) => (
                  <span
                    key={ember.id}
                    className="carbon-ember"
                    data-dur={ember.dur}
                    data-delay={ember.delay}
                    data-drift={ember.drift}
                    style={{
                      position: 'absolute',
                      left: ember.left,
                      bottom: ember.bottom,
                      width: `${ember.size}px`,
                      height: `${ember.size}px`,
                      borderRadius: '50%',
                      background:
                        'radial-gradient(circle, rgba(242, 210, 114, 0.9) 0%, rgba(242, 168, 29, 0.45) 55%, rgba(15, 15, 15, 0.8) 100%)',
                      boxShadow: '0 0 10px rgba(242, 168, 29, 0.45)',
                      zIndex: 1,
                      pointerEvents: 'none',
                      willChange: 'transform, opacity',
                    }}
                  />
                ))}

                <div className="biryani-beat-layer" style={{ position: 'relative', zIndex: 2, willChange: 'transform' }}>
                  <img
                    ref={biryaniRef}
                    src="/biryani-hero.png"
                    alt="Al-Riz Royal Chicken Dum Biryani"
                    width={380}
                    height={272}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                      willChange: 'transform',
                      filter: 'drop-shadow(0 38px 58px rgba(0, 0, 0, 0.85))',
                    }}
                  />
                </div>

                {/* Animated Hot Smoke / Steam Rising From the Biryani Pot */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 4,
                    pointerEvents: 'none',
                    overflow: 'visible',
                    mixBlendMode: 'screen',
                    filter: 'blur(5px)',
                    transform: 'translate3d(0, 0, 0)',
                    willChange: 'transform',
                  }}
                >
                  <div
                    className="hot-steam-rim-glow"
                    style={{
                      position: 'absolute',
                      left: '16%',
                      top: '18%',
                      width: '68%',
                      height: '30%',
                      borderRadius: '50%',
                      background:
                        'radial-gradient(ellipse at 50% 62%, rgba(255, 249, 236, 0.42) 0%, rgba(255, 245, 224, 0.16) 52%, transparent 78%)',
                      opacity: 0.45,
                      willChange: 'transform, opacity',
                    }}
                  />
                  {HOT_STEAM_WISPS.map((wisp) => (
                    <svg
                      key={wisp.id}
                      className="hot-steam-wisp"
                      data-dur={wisp.dur}
                      data-delay={wisp.delay}
                      data-sway-x={wisp.swayX}
                      data-rise-y={wisp.riseY}
                      data-rot={wisp.rot}
                      viewBox="0 0 100 200"
                      style={{
                        position: 'absolute',
                        left: wisp.left,
                        top: wisp.top,
                        width: `${wisp.width}px`,
                        height: `${wisp.height}px`,
                        overflow: 'visible',
                        willChange: 'transform, opacity',
                      }}
                    >
                      <defs>
                        <linearGradient id={`grad-${wisp.id}`} x1="0%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="rgba(255, 248, 232, 0)" />
                          <stop offset="22%" stopColor="rgba(255, 250, 238, 0.72)" />
                          <stop offset="62%" stopColor="rgba(255, 252, 246, 0.44)" />
                          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                        </linearGradient>
                        <radialGradient id={`puff-${wisp.id}`} cx="50%" cy="55%" r="50%">
                          <stop offset="0%" stopColor="rgba(255, 250, 240, 0.45)" />
                          <stop offset="100%" stopColor="rgba(255, 250, 240, 0)" />
                        </radialGradient>
                      </defs>
                      <ellipse cx="50" cy="115" rx="34" ry="52" fill={`url(#puff-${wisp.id})`} />
                      <path
                        d="M50 192 C20 152, 78 118, 42 78 C16 48, 72 22, 48 4 C68 28, 30 52, 60 84 C90 120, 36 154, 50 192 Z"
                        fill={`url(#grad-${wisp.id})`}
                      />
                    </svg>
                  ))}
                </div>

                {FLOATING_SPICES.map((spice) => (
                  <div
                    key={spice.id}
                    className="spice-scroll-item"
                    data-init-rot={spice.initRot}
                    data-outer-x={spice.outerX}
                    data-outer-y={spice.outerY}
                    data-outer-rot={spice.outerRot}
                    style={{
                      position: 'absolute',
                      ...spice.style,
                      pointerEvents: 'none',
                      willChange: 'transform',
                    }}
                  >
                    <img
                      src={spice.src}
                      alt={spice.alt}
                      className="spice-ambient-img"
                      data-float-y={spice.floatY}
                      data-float-rot={spice.floatRot}
                      data-dur={spice.dur}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        willChange: 'transform',
                        filter: 'drop-shadow(0 18px 22px rgba(0, 0, 0, 0.7))',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="hero-poster home-hero-section">
          <div className="home-hero-copy">

            <h1 style={{ fontFamily: 'var(--font-salmond)', fontSize: 'clamp(44px, 6.5vw, 90px)', lineHeight: '1.04', letterSpacing: '0.01em', color: '#F4F4F4', marginBottom: '20px', fontWeight: '700' }}>
              Biryani Brings<br />
              Back <span style={{ color: 'var(--color-saffron-gold)' }}>Memories</span>
            </h1>

            <p style={{ fontFamily: 'var(--font-graphikx)', color: 'var(--color-muted-cream)', fontSize: 'clamp(15px, 2.2vw, 17px)', lineHeight: '1.65', marginBottom: '28px', maxWidth: '520px' }}>
              Now newly opening in Pollachi — wood-fired Chicken Biryani, hand-beaten flaky Parotta, thick pepper Chicken Gravy, crispy Chicken 65, and chilled Saffron Clay-Pot Phirni.
            </p>

            <div className="home-hero-actions">
              <Link
                to="/book"
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', borderRadius: '30px', padding: '13px 28px', fontSize: '14px' }}
              >
                ORDER NOW <span style={{ fontSize: '16px' }}>→</span>
              </Link>
              <Link
                to="/menu"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  borderRadius: '30px',
                  padding: '13px 26px',
                  fontSize: '14px',
                  fontWeight: '700',
                  letterSpacing: '0.06em',
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(242, 168, 29, 0.35)',
                  textDecoration: 'none',
                }}
              >
                VIEW FULL MENU
              </Link>
              <a
                href="tel:+916379074068"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  borderRadius: '30px',
                  padding: '12px 20px',
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '0.06em',
                  color: 'var(--color-saffron-gold)',
                  backgroundColor: 'var(--color-surface-glass)',
                  textDecoration: 'none',
                }}
              >
                <Phone size={15} /> +91 63790 74068
              </a>
            </div>
          </div>

          <div className="home-hero-spacer"></div>
        </section>

        <div className="poster-section home-hero-divider" style={{ paddingTop: '0', paddingBottom: '0' }}>
          <div className="dotted-divider"></div>
        </div>

        {/* Second Section: Al-Riz Kitchen Philosophy */}
        <section ref={secondSectionRef} className="poster-section home-story-section">
          <div className="home-story-grid">
            <div className="home-story-spacer"></div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.2 }}
              className="home-story-copy"
            >
              <div className="text-eyebrow" style={{ color: 'var(--color-saffron-gold)', letterSpacing: '0.2em', fontSize: '12.5px', fontWeight: '700', marginBottom: '12px' }}>
                NEWLY OPENING • POLLACHI • AL-RIZ BIRIYANI
              </div>

              <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: 'clamp(38px, 4.5vw, 58px)', lineHeight: '1.14', letterSpacing: '0.01em', color: '#FFFFFF', marginBottom: '24px', fontWeight: '700' }}>
                Alriz <span style={{ color: 'var(--color-saffron-gold)' }}>Dum Biryani.</span>
              </h2>

              <p style={{ fontFamily: 'var(--font-graphikx)', color: '#F2E8DF', fontSize: '16px', lineHeight: '1.8', marginBottom: '18px' }}>
                Al-Riz Biriyani is newly opening in Pollachi with authentic wood-fired Chicken Biryani, freshly roasted green cardamom, cinnamon bark, mint, and pure ghee sealed in brass handis.
              </p>

              <p style={{ fontFamily: 'var(--font-graphikx)', color: '#F2E8DF', fontSize: '16px', lineHeight: '1.8', marginBottom: '26px' }}>
                Drop in for steaming Chicken Biryani, evening tawa Parotta drenched in thick Chicken Gravy, crispy Chicken 65, and chilled Saffron Phirni — or book family bucket packs ahead.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px', fontSize: '15px', fontWeight: '500' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-saffron-gold)' }}>
                  <Flame size={18} /> <span style={{ color: '#FFFFFF' }}>Fresh Dum Batches at 11:00 AM &amp; 7:00 PM Daily</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-saffron-gold)' }}>
                  <MapPin size={18} /> <span style={{ color: '#FFFFFF' }}>Newly Opening in Pollachi, Tamil Nadu • Dine-In, Parcel &amp; Buckets</span>
                </div>
                <a href="tel:+916379074068" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-saffron-gold)', textDecoration: 'none' }}>
                  <Phone size={18} /> <span style={{ color: '#FFFFFF' }}>+91 63790 74068</span>
                </a>
              </div>

              <Link
                to="/book"
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', borderRadius: '30px', padding: '16px 32px', fontSize: '15px' }}
              >
                Book Orders <span style={{ fontSize: '18px' }}>→</span>
              </Link>
            </motion.div>
          </div>
        </section>
      </div>

      <div className="poster-section" style={{ paddingTop: '0', paddingBottom: '0' }}>
        <div className="dotted-divider"></div>
      </div>

      {/* House Specials Showcase */}
      <section className="poster-section" style={{ textAlign: 'center' }}>
        <div className="text-eyebrow" style={{ color: 'var(--color-muted-cream)', letterSpacing: '0.2em', marginBottom: '10px' }}>
          NEWLY OPENING IN POLLACHI • FIVE PILLARS OF AL-RIZ
        </div>
        <h2 className="text-display" style={{ fontSize: 'clamp(44px, 7vw, 90px)', marginBottom: '28px' }}>
          HOUSE SPECIALS
        </h2>
        {isMobileCarousel ? (
          <MobileOwlCarousel
            items={dynamicHouseHighlights}
            autoPlay={true}
            labelPrefix="special"
            renderItem={(card) => (
              <div
                className="surface-card home-highlights-card"
                style={{
                  padding: '0',
                  overflow: 'hidden',
                  position: 'relative',
                  borderRadius: '14px',
                  boxShadow: '0 14px 28px rgba(0, 0, 0, 0.45)',
                  textAlign: 'left',
                }}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(11, 9, 8, 0.94) 16%, rgba(31, 27, 24, 0.35) 56%, transparent 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '12px',
                  }}
                >
                  <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '17px', color: '#FFFFFF', marginBottom: '3px', lineHeight: '1.15' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '10.5px', color: 'var(--color-muted-cream)', lineHeight: '1.35' }}>
                    {card.caption}
                  </p>
                </div>
              </div>
            )}
          />
        ) : (
          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {dynamicHouseHighlights.map((card, idx) => (
              <motion.div
                key={idx}
                initial="rest"
                whileHover="hover"
                whileTap="hover"
                animate="rest"
                className="surface-card home-highlights-card"
                style={{
                  padding: '0',
                  overflow: 'hidden',
                  position: 'relative',
                  borderRadius: '18px',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <motion.div
                  variants={{
                    rest: { y: '100%', opacity: 0 },
                    hover: { y: '0%', opacity: 1 },
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(11, 9, 8, 0.96) 18%, rgba(31, 27, 24, 0.45) 58%, transparent 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '22px',
                  }}
                >
                  <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '24px', color: '#FFFFFF', marginBottom: '6px' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--color-muted-cream)', lineHeight: '1.45' }}>
                    {card.caption}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <div className="poster-section" style={{ paddingTop: '0', paddingBottom: '0' }}>
        <div className="dotted-divider"></div>
      </div>

      {/* Scroll-Driven Dish Showcase Slider */}
      <section
        ref={specialsRef}
        style={{
          width: '100%',
          maxWidth: 'none',
          padding: '28px 0',
          textAlign: 'center',
        }}
      >
        <div className="text-eyebrow" style={{ color: 'var(--color-muted-cream)', letterSpacing: '0.2em', marginBottom: '16px' }}>
          CHICKEN BIRIYANI • BEEF BIRIYANI • PAROTTA • CHICKEN 65 • CHUKKA • DOSA
        </div>

        <div
          style={{
            width: '100%',
            height: 'clamp(250px, 44vw, 520px)',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(20px, 2.8vw, 38px)',
              transform: 'rotate(-15deg) translate3d(0, 0, 0)',
              transformOrigin: 'center center',
              backfaceVisibility: 'hidden',
              width: '100%',
            }}
          >
            <div
              ref={row1TrackRef}
              style={{
                display: 'flex',
                gap: 'clamp(20px, 3vw, 44px)',
                width: 'max-content',
                willChange: 'transform',
                backfaceVisibility: 'hidden',
              }}
            >
              {[...dynamicSpecialsRow1, ...dynamicSpecialsRow1].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  style={{
                    flex: '0 0 clamp(260px, 36vw, 520px)',
                    aspectRatio: '13 / 10',
                    borderRadius: '15px',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              ))}
            </div>

            <div
              ref={row2TrackRef}
              style={{
                display: 'flex',
                gap: 'clamp(20px, 3vw, 44px)',
                width: 'max-content',
                willChange: 'transform',
                backfaceVisibility: 'hidden',
              }}
            >
              {[...dynamicSpecialsRow2, ...dynamicSpecialsRow2].map((item, idx) => (
                <div
                  key={`r2-${idx}`}
                  style={{
                    flex: '0 0 clamp(260px, 36vw, 520px)',
                    aspectRatio: '13 / 10',
                    borderRadius: '15px',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="poster-section" style={{ paddingTop: '0', paddingBottom: '0' }}>
        <div className="dotted-divider"></div>
      </div>

      {/* Signature Feast Platters */}
      <section className="poster-section" style={{ textAlign: 'center', paddingTop: '28px', paddingBottom: '40px' }}>
        <div className="text-eyebrow" style={{ color: 'var(--color-muted-cream)', letterSpacing: '0.2em', marginBottom: '10px' }}>
          NEWLY OPENING IN POLLACHI • BUILD YOUR FEAST
        </div>
        <h2 className="text-display" style={{ fontSize: 'clamp(44px, 7.5vw, 96px)', marginBottom: '20px' }}>
          SIGNATURE PLATTERS
        </h2>

        {dynamicSignatureDishes.length === 0 ? (
          <div style={{ color: 'var(--color-muted-cream)', fontSize: '14px', padding: '20px 0' }}>
            No dishes currently available. Add or enable dishes in the Admin panel.
          </div>
        ) : isMobileCarousel ? (
          <MobileOwlCarousel
            items={dynamicSignatureDishes}
            autoPlay={false}
            labelPrefix="platter"
            renderItem={(item) => renderPlatterCard(item, true)}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '22px', alignItems: 'start', marginTop: '16px' }}>
            {dynamicSignatureDishes.map((item) => renderPlatterCard(item, false))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
