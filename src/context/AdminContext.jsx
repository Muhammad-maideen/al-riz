import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  MENU_CATEGORIES,
  getDishPhoto,
} from '../data/menuData';
import {
  AdminContext,
  ADMIN_STORAGE_KEY,
  STOREFRONT_ORDERS_KEY,
  DEFAULT_ADMIN_SETTINGS,
} from './useAdmin';

const createSeedData = () => {
  const categories = MENU_CATEGORIES.map((cat, idx) => ({
    id: cat.id,
    eyebrow: cat.eyebrow,
    title: cat.title,
    image: cat.image,
    sortOrder: idx + 1,
    active: true,
  }));

  const dishes = MENU_CATEGORIES.flatMap((cat) =>
    cat.items.map((item, idx) => ({
      id: item.id,
      categoryId: cat.id,
      name: item.name,
      desc: item.desc,
      price: item.price,
      image: getDishPhoto(item.id, cat.id),
      tag:
        idx === 0
          ? 'Bestseller'
          : item.id.includes('65') || item.id.includes('chukka')
            ? 'Chef Special'
            : '',
      available: true,
      featured: idx === 0,
      ...(item.customPortions ? { customPortions: item.customPortions } : {}),
    }))
  );

  const combos = [
    {
      id: 'combo-chicken-biriyani-65',
      name: 'Chicken Biriyani + Chicken 65',
      desc: 'Chicken Biriyani paired with crispy Chicken 65 & brinjal salna',
      dishIds: ['chicken-biriyani', 'chicken-65'],
      originalPrice: 330,
      comboPrice: 300,
      image: '/biryani-hero.jpg',
      badge: 'Opening Special',
      active: true,
    },
    {
      id: 'combo-parotta-chicken-gravy',
      name: 'Parotta + Chicken Gravy Duo',
      desc: 'Hot flaky Parotta served with Al-Riz Chicken Gravy',
      dishIds: ['parotta', 'chicken-gravy'],
      originalPrice: 200,
      comboPrice: 185,
      image: '/parotta.jpg',
      badge: 'Daily Duo',
      active: true,
    },
    {
      id: 'combo-beef-biriyani-chukka',
      name: 'Beef Biriyani + Beef Chukka',
      desc: 'Aromatic Beef Biriyani paired with pepper-roasted Beef Chukka',
      dishIds: ['beef-biriyani', 'beef-chukka'],
      originalPrice: 370,
      comboPrice: 340,
      image: '/beef-biriyani.jpg',
      badge: 'Chef Pick',
      active: true,
    },
    {
      id: 'combo-tawa-parotta-65',
      name: 'Parotta + Chicken 65 + Omlette',
      desc: 'Flaky Parotta, crispy Chicken 65 & hot tawa Omlette',
      dishIds: ['parotta', 'chicken-65', 'omlette'],
      originalPrice: 225,
      comboPrice: 205,
      image: '/chicken-65.jpg',
      badge: 'Evening Hit',
      active: true,
    },
  ];

  const offers = [
    {
      id: 'offer-pollachi-opening',
      title: 'Pollachi Grand Opening Feast',
      subtitle: 'Flat 15% off on Chicken Biriyani & Beef Biriyani orders above ₹350',
      discountType: 'percentage',
      discountValue: 15,
      scope: 'biryani',
      minOrder: 350,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      badgeText: '15% OFF',
      active: true,
    },
    {
      id: 'offer-evening-tawa',
      title: 'Evening Tawa Hour Special',
      subtitle: 'Flat ₹40 instant discount on Parotta & Kothu combos after 6 PM',
      discountType: 'flat',
      discountValue: 40,
      scope: 'combos',
      minOrder: 249,
      startDate: '2026-12-01',
      endDate: '2027-01-15',
      badgeText: '₹40 OFF',
      active: true,
    },
    {
      id: 'offer-tiffin-morning',
      title: 'Tawa Tiffin & Egg Combo Deal',
      subtitle: 'Flat ₹30 off on Dosa, Idly, Appam & Muttai Appam orders above ₹200',
      discountType: 'flat',
      discountValue: 30,
      scope: 'tiffin',
      minOrder: 200,
      startDate: '2026-12-05',
      endDate: '2026-12-31',
      badgeText: '₹30 OFF',
      active: false,
    },
  ];

  const coupons = [
    {
      id: 'cpn-alriz20',
      code: 'ALRIZOPEN20',
      description: 'Pollachi launch celebratory 20% discount up to ₹120',
      discountType: 'percentage',
      discountValue: 20,
      maxDiscount: 120,
      minOrder: 299,
      usedCount: 42,
      usageLimit: 200,
      expiryDate: '2026-12-31',
      active: true,
    },
    {
      id: 'cpn-biryani100',
      code: 'BIRYANI100',
      description: 'Flat ₹100 off on Chicken & Beef Biriyani group orders',
      discountType: 'flat',
      discountValue: 100,
      maxDiscount: 100,
      minOrder: 799,
      usedCount: 19,
      usageLimit: 100,
      expiryDate: '2027-01-31',
      active: true,
    },
    {
      id: 'cpn-pollachi50',
      code: 'POLLACHI50',
      description: 'Flat ₹50 off on evening parotta & chilly parcels',
      discountType: 'flat',
      discountValue: 50,
      maxDiscount: 50,
      minOrder: 250,
      usedCount: 68,
      usageLimit: 150,
      expiryDate: '2026-12-28',
      active: true,
    },
    {
      id: 'cpn-tawa40',
      code: 'TAWA40',
      description: 'Flat ₹40 off on Dosa, Appam & Egg Specials above ₹220',
      discountType: 'flat',
      discountValue: 40,
      maxDiscount: 40,
      minOrder: 220,
      usedCount: 12,
      usageLimit: 50,
      expiryDate: '2026-12-20',
      active: false,
    },
  ];

  const orders = [
    {
      orderNumber: 'ALR-4821',
      customer: { name: 'Karthik Raja', phone: '+91 98422 31904' },
      itemsSummary: '2× Chicken Biriyani, 1× Chicken 65',
      totalItems: 3,
      grandTotal: 510,
      status: 'Preparing',
      createdAt: '10 mins ago',
    },
    {
      orderNumber: 'ALR-4820',
      customer: { name: 'Fathima Nisha', phone: '+91 97890 44120' },
      itemsSummary: '2× Beef Biriyani, 1× Beef Chukka',
      totalItems: 3,
      grandTotal: 560,
      status: 'Ready',
      createdAt: '24 mins ago',
    },
    {
      orderNumber: 'ALR-4819',
      customer: { name: 'Praveen Kumar', phone: '+91 94431 78512' },
      itemsSummary: '3× Parotta, 1× Chicken Gravy',
      totalItems: 4,
      grandTotal: 280,
      status: 'Delivered',
      createdAt: '48 mins ago',
    },
    {
      orderNumber: 'ALR-4818',
      customer: { name: 'Arjun S', phone: '+91 96295 11083' },
      itemsSummary: '1× Beef Kothu Parotta, 2× Omlette',
      totalItems: 3,
      grandTotal: 250,
      status: 'Delivered',
      createdAt: '1 hr ago',
    },
    {
      orderNumber: 'ALR-4817',
      customer: { name: 'Meenakshi V', phone: '+91 90037 65419' },
      itemsSummary: '2× Muttai Appam, 2× Dosa, 1× Chicken Chukka',
      totalItems: 5,
      grandTotal: 410,
      status: 'Pending',
      createdAt: '2 hrs ago',
    },
  ];

  const settings = { ...DEFAULT_ADMIN_SETTINGS };

  return {
    categories,
    dishes,
    combos,
    offers,
    coupons,
    orders,
    settings,
  };
};

const readStorefrontOrders = () => {
  try {
    const raw = localStorage.getItem(STOREFRONT_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const mergeOrders = (baseOrders, storefrontOrders) => {
  if (!storefrontOrders.length) return baseOrders;
  const existingNumbers = new Set(baseOrders.map((o) => o.orderNumber));
  const fresh = storefrontOrders.filter((o) => !existingNumbers.has(o.orderNumber));
  return fresh.length ? [...fresh, ...baseOrders] : baseOrders;
};

const LEGACY_SEED_IMAGES = new Set([
  '/royal-biryani.jpg',
  '/biryani-hero.jpg',
  '/parotta.jpg',
  '/chilly-chicken.jpg',
  '/chicken-gravy.jpg',
  '/dosa.png',
  '/idli.png',
  '/dosaSecond.png',
  '/thali.png',
  '/omlette.jpg',
]);

const migrateSeedImages = (categories, dishes, combos) => {
  const nextCategories = categories.map((cat) =>
    cat.id === 'eggs' && (cat.image === '/thali.png' || cat.image === '/omlette.jpg')
      ? { ...cat, image: '/omlette-cutout.png' }
      : cat
  );

  const nextDishes = dishes.map((dish) => {
    const exactPhoto = getDishPhoto(dish.id, dish.categoryId, dish.name);
    if (exactPhoto && (!dish.image || LEGACY_SEED_IMAGES.has(dish.image))) {
      return { ...dish, image: exactPhoto };
    }
    return dish;
  });

  const nextCombos = combos.map((combo) => {
    if (combo.id === 'combo-chicken-biriyani-65' && combo.image === '/royal-biryani.jpg') {
      return { ...combo, image: '/biryani-hero.jpg' };
    }
    if (combo.id === 'combo-beef-biriyani-chukka' && combo.image === '/biryani-hero.jpg') {
      return { ...combo, image: '/beef-biriyani.jpg' };
    }
    return combo;
  });

  return { categories: nextCategories, dishes: nextDishes, combos: nextCombos };
};

const loadStoredState = () => {
  const seed = createSeedData();
  const storefrontOrders = readStorefrontOrders();
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) {
      return {
        ...seed,
        orders: mergeOrders(seed.orders, storefrontOrders),
      };
    }
    const parsed = JSON.parse(raw);
    const baseOrders = Array.isArray(parsed.orders) ? parsed.orders : seed.orders;
    const rawCategories = Array.isArray(parsed.categories) ? parsed.categories : seed.categories;
    const rawDishes = Array.isArray(parsed.dishes) ? parsed.dishes : seed.dishes;
    const rawCombos = Array.isArray(parsed.combos) ? parsed.combos : seed.combos;
    const migrated = migrateSeedImages(rawCategories, rawDishes, rawCombos);
    return {
      categories: migrated.categories,
      dishes: migrated.dishes,
      combos: migrated.combos,
      offers: Array.isArray(parsed.offers) ? parsed.offers : seed.offers,
      coupons: Array.isArray(parsed.coupons) ? parsed.coupons : seed.coupons,
      orders: mergeOrders(baseOrders, storefrontOrders),
      settings: { ...seed.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return {
      ...seed,
      orders: mergeOrders(seed.orders, storefrontOrders),
    };
  }
};

export const AdminProvider = ({ children }) => {
  const [store, setStore] = useState(loadStoredState);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, tone = 'gold') => {
    const id = Date.now();
    setToast({ id, message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist admin store
  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore storage quota errors
    }
  }, [store]);

  // Merge any new storefront orders placed in OrderContext
  const syncStorefrontOrders = useCallback(() => {
    try {
      const raw = localStorage.getItem(STOREFRONT_ORDERS_KEY);
      if (!raw) return;
      const storefrontOrders = JSON.parse(raw);
      if (!Array.isArray(storefrontOrders) || storefrontOrders.length === 0) return;

      setStore((prev) => {
        const existingNumbers = new Set(prev.orders.map((o) => o.orderNumber));
        const fresh = storefrontOrders.filter((o) => !existingNumbers.has(o.orderNumber));
        if (fresh.length === 0) return prev;
        return {
          ...prev,
          orders: [...fresh, ...prev.orders],
        };
      });
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STOREFRONT_ORDERS_KEY) {
        syncStorefrontOrders();
      } else if (e.key === ADMIN_STORAGE_KEY && e.newValue) {
        setStore(loadStoredState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [syncStorefrontOrders]);

  /* Categories CRUD */
  const saveCategory = useCallback(
    (categoryData) => {
      setStore((prev) => {
        const exists = prev.categories.some((c) => c.id === categoryData.id);
        const nextCategories = exists
          ? prev.categories.map((c) => (c.id === categoryData.id ? { ...c, ...categoryData } : c))
          : [...prev.categories, categoryData];
        return { ...prev, categories: nextCategories };
      });
      showToast(`Category "${categoryData.title}" saved.`);
    },
    [showToast]
  );

  const toggleCategoryActive = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      categories: prev.categories.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    }));
  }, []);

  const deleteCategory = useCallback(
    (id) => {
      setStore((prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c.id !== id),
      }));
      showToast('Category deleted.', 'danger');
    },
    [showToast]
  );

  /* Dishes CRUD */
  const saveDish = useCallback(
    (dishData) => {
      setStore((prev) => {
        const exists = prev.dishes.some((d) => d.id === dishData.id);
        const nextDishes = exists
          ? prev.dishes.map((d) => (d.id === dishData.id ? { ...d, ...dishData } : d))
          : [dishData, ...prev.dishes];
        return { ...prev, dishes: nextDishes };
      });
      showToast(`Dish "${dishData.name}" saved.`);
    },
    [showToast]
  );

  const toggleDishField = useCallback((id, field) => {
    setStore((prev) => ({
      ...prev,
      dishes: prev.dishes.map((d) => (d.id === id ? { ...d, [field]: !d[field] } : d)),
    }));
  }, []);

  const deleteDish = useCallback(
    (id) => {
      setStore((prev) => ({
        ...prev,
        dishes: prev.dishes.filter((d) => d.id !== id),
      }));
      showToast('Dish removed from menu.', 'danger');
    },
    [showToast]
  );

  /* Combos CRUD */
  const saveCombo = useCallback(
    (comboData) => {
      setStore((prev) => {
        const exists = prev.combos.some((c) => c.id === comboData.id);
        const nextCombos = exists
          ? prev.combos.map((c) => (c.id === comboData.id ? { ...c, ...comboData } : c))
          : [comboData, ...prev.combos];
        return { ...prev, combos: nextCombos };
      });
      showToast(`Combo "${comboData.name}" saved.`);
    },
    [showToast]
  );

  const toggleComboActive = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      combos: prev.combos.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    }));
  }, []);

  const deleteCombo = useCallback(
    (id) => {
      setStore((prev) => ({
        ...prev,
        combos: prev.combos.filter((c) => c.id !== id),
      }));
      showToast('Combo deleted.', 'danger');
    },
    [showToast]
  );

  /* Offers CRUD */
  const saveOffer = useCallback(
    (offerData) => {
      setStore((prev) => {
        const exists = prev.offers.some((o) => o.id === offerData.id);
        const nextOffers = exists
          ? prev.offers.map((o) => (o.id === offerData.id ? { ...o, ...offerData } : o))
          : [offerData, ...prev.offers];
        return { ...prev, offers: nextOffers };
      });
      showToast(`Offer "${offerData.title}" saved.`);
    },
    [showToast]
  );

  const toggleOfferActive = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      offers: prev.offers.map((o) => (o.id === id ? { ...o, active: !o.active } : o)),
    }));
  }, []);

  const deleteOffer = useCallback(
    (id) => {
      setStore((prev) => ({
        ...prev,
        offers: prev.offers.filter((o) => o.id !== id),
      }));
      showToast('Offer deleted.', 'danger');
    },
    [showToast]
  );

  /* Coupons CRUD */
  const saveCoupon = useCallback(
    (couponData) => {
      setStore((prev) => {
        const exists = prev.coupons.some((c) => c.id === couponData.id);
        const nextCoupons = exists
          ? prev.coupons.map((c) => (c.id === couponData.id ? { ...c, ...couponData } : c))
          : [couponData, ...prev.coupons];
        return { ...prev, coupons: nextCoupons };
      });
      showToast(`Coupon "${couponData.code}" saved.`);
    },
    [showToast]
  );

  const toggleCouponActive = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    }));
  }, []);

  const deleteCoupon = useCallback(
    (id) => {
      setStore((prev) => ({
        ...prev,
        coupons: prev.coupons.filter((c) => c.id !== id),
      }));
      showToast('Coupon deleted.', 'danger');
    },
    [showToast]
  );

  /* Orders */
  const updateOrderStatus = useCallback(
    (orderNumber, status) => {
      setStore((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.orderNumber === orderNumber ? { ...o, status } : o
        ),
      }));
      showToast(`Order ${orderNumber} marked as ${status}.`);
    },
    [showToast]
  );

  /* Settings */
  const updateSettings = useCallback(
    (nextSettings) => {
      setStore((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...nextSettings },
      }));
      showToast('Kitchen & store settings updated.');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    const seed = createSeedData();
    setStore(seed);
    try {
      localStorage.removeItem(STOREFRONT_ORDERS_KEY);
    } catch {
      // ignore
    }
    showToast('Admin data reset to Al-Riz defaults.');
  }, [showToast]);

  const publicCategories = useMemo(
    () =>
      [...store.categories]
        .filter((cat) => cat.active !== false)
        .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0))
        .map((cat) => ({
          ...cat,
          items: store.dishes.filter(
            (dish) => dish.categoryId === cat.id && dish.available !== false
          ),
        })),
    [store.categories, store.dishes]
  );

  const publicCategoryTabs = useMemo(
    () => [
      { id: 'all', label: 'All', img: '/thali.png' },
      ...publicCategories.map((cat) => ({
        id: cat.id,
        label: cat.title,
        img: cat.image || '/biryani-hero.png',
      })),
    ],
    [publicCategories]
  );

  const publicDishes = useMemo(
    () => publicCategories.flatMap((cat) => cat.items),
    [publicCategories]
  );

  const publicCombos = useMemo(
    () => store.combos.filter((combo) => combo.active !== false),
    [store.combos]
  );

  const publicOffers = useMemo(
    () => store.offers.filter((offer) => offer.active !== false),
    [store.offers]
  );

  const resolveCategoryMeta = useCallback(
    (categoryId) =>
      store.categories.find((cat) => cat.id === categoryId) ||
      store.categories[0] || {
        id: categoryId || 'biryani',
        title: 'House Specials',
        eyebrow: 'FRESH KITCHEN',
        image: '/biryani-hero.png',
      },
    [store.categories]
  );

  const resolveDishPhoto = useCallback(
    (itemId, categoryId) => {
      const dish = store.dishes.find((d) => d.id === itemId);
      if (dish?.image) return dish.image;
      const cat = store.categories.find((c) => c.id === categoryId);
      return getDishPhoto(itemId, categoryId, dish?.name) || cat?.image || '/biryani-hero.jpg';
    },
    [store.dishes, store.categories]
  );

  const resolveDishById = useCallback(
    (itemId, categoryId) => {
      if (categoryId) {
        const cat = publicCategories.find((c) => c.id === categoryId);
        const found = cat?.items.find((item) => item.id === itemId);
        if (found) return { item: found, category: cat };
      }
      for (const cat of publicCategories) {
        const found = cat.items.find((item) => item.id === itemId);
        if (found) return { item: found, category: cat };
      }
      return null;
    },
    [publicCategories]
  );

  const counts = useMemo(
    () => ({
      categories: store.categories.length,
      dishes: store.dishes.length,
      combos: store.combos.length,
      offers: store.offers.length,
      coupons: store.coupons.length,
      activeOffers: store.offers.filter((o) => o.active).length,
      activeCoupons: store.coupons.filter((c) => c.active).length,
      orders: store.orders.length,
    }),
    [store]
  );

  const value = {
    ...store,
    publicCategories,
    publicCategoryTabs,
    publicDishes,
    publicCombos,
    publicOffers,
    resolveCategoryMeta,
    resolveDishPhoto,
    resolveDishById,
    counts,
    toast,
    showToast,
    syncStorefrontOrders,
    saveCategory,
    toggleCategoryActive,
    deleteCategory,
    saveDish,
    toggleDishField,
    deleteDish,
    saveCombo,
    toggleComboActive,
    deleteCombo,
    saveOffer,
    toggleOfferActive,
    deleteOffer,
    saveCoupon,
    toggleCouponActive,
    deleteCoupon,
    updateOrderStatus,
    updateSettings,
    resetDemoData,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};
