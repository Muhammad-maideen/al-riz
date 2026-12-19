import { createContext, useContext } from 'react';

export const ADMIN_STORAGE_KEY = 'alriz_admin_store_v2';
export const STOREFRONT_ORDERS_KEY = 'alriz_storefront_orders_v1';
export const ADMIN_CREDENTIALS_KEY = 'alriz_admin_credentials_v1';
export const ADMIN_CUSTOMERS_KEY = 'alriz_admin_customers_v1';

export const getRegisteredCustomers = () => {
  try {
    const raw = localStorage.getItem(ADMIN_CUSTOMERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const upsertRegisteredCustomer = (customer) => {
  const name = (customer?.name || '').trim();
  const phone = (customer?.phone || '').trim();
  if (!name && !phone) return getRegisteredCustomers();

  const existing = getRegisteredCustomers();
  const now = new Date().toISOString();
  const matchIdx = existing.findIndex(
    (c) => (phone && c.phone === phone) || (name && c.name.toLowerCase() === name.toLowerCase())
  );

  const entry = {
    id: matchIdx >= 0 ? existing[matchIdx].id : `cust-${Date.now()}`,
    name,
    phone,
    address: (customer?.address || '').trim(),
    location: customer?.location || null,
    registeredAt: matchIdx >= 0 ? existing[matchIdx].registeredAt : now,
    updatedAt: now,
  };

  const next =
    matchIdx >= 0
      ? existing.map((c, idx) => (idx === matchIdx ? entry : c))
      : [entry, ...existing];

  try {
    localStorage.setItem(ADMIN_CUSTOMERS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
};

export const deleteRegisteredCustomer = (id) => {
  const next = getRegisteredCustomers().filter((c) => c.id !== id);
  try {
    localStorage.setItem(ADMIN_CUSTOMERS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
};

export const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'mohammed',
  password: 'maideen@2001',
};

export const getAdminCredentials = () => {
  try {
    const raw = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
    if (!raw) return DEFAULT_ADMIN_CREDENTIALS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.username === 'string' && typeof parsed.password === 'string') {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_ADMIN_CREDENTIALS;
};

export const saveAdminCredentials = ({ username, password }) => {
  const next = {
    username: username.trim(),
    password,
  };
  localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(next));
  return next;
};

export const ADMIN_IMAGE_PRESETS = [
  { label: 'Chicken Biriyani', url: '/biryani-hero.jpg' },
  { label: 'Beef Biriyani', url: '/beef-biriyani.jpg' },
  { label: 'Royal Biriyani', url: '/royal-biryani.jpg' },
  { label: 'Biriyani Cutout', url: '/biryani-hero.png' },
  { label: 'Flaky Parotta', url: '/parotta.jpg' },
  { label: 'Mutta Parotta', url: '/mutta-parotta.jpg' },
  { label: 'Chicken Kothu Parotta', url: '/chicken-kothu-parotta.jpg' },
  { label: 'Beef Kothu Parotta', url: '/beef-kothu-parotta.jpg' },
  { label: 'Veg Parotta', url: '/veg-parotta.jpg' },
  { label: 'Parotta Cutout', url: '/parotta-cutout.png' },
  { label: 'Chicken 65', url: '/chicken-65.jpg' },
  { label: 'Chicken Chukka', url: '/chicken-chukka.jpg' },
  { label: 'Beef Chilly', url: '/beef-chilly.jpg' },
  { label: 'Beef Chukka', url: '/beef-chukka.jpg' },
  { label: 'Chilly Cutout', url: '/chilly-cutout.png' },
  { label: 'Chicken Gravy', url: '/chicken-gravy.jpg' },
  { label: 'Beef Gravy', url: '/beef-gravy.jpg' },
  { label: 'Gravy Cutout', url: '/gravy-cutout.png' },
  { label: 'Plain Dosa', url: '/dosa-dish.jpg' },
  { label: 'Steamed Idly', url: '/idly-dish.jpg' },
  { label: 'Lacy Appam', url: '/appam.jpg' },
  { label: 'Muttai Appam', url: '/muttai-appam.jpg' },
  { label: 'Tawa Omlette', url: '/omlette.jpg' },
  { label: 'Omlette Cutout', url: '/omlette-cutout.png' },
  { label: 'Off Boil Egg', url: '/off-boil.jpg' },
  { label: 'Al-Riz Thali', url: '/thali.png' },
];

export const DEFAULT_ADMIN_SETTINGS = {
  restaurantName: 'Al-Riz Biriyani Hotel',
  tagline: 'Biryani Brings Back Memories.',
  cityLabel: 'Newly Opening in Pollachi',
  address: 'Al-Riz Biriyani Hotel, Pollachi, Tamil Nadu',
  phone: '+91 63790 74068',
  whatsapp: '+91 63790 74068',
  email: 'orders@alrizbiriyani.in',
  kitchenOpen: true,
  openingHours: '11:00 AM – 11:00 PM',
  dumBatches: '11:00 AM & 7:00 PM',
  acceptPreOrders: true,
  acceptBucketOrders: true,
  currencySymbol: '₹',
  gstPercent: 5,
  packagingFee: 20,
  minOrderAmount: 120,
  freeDeliveryAbove: 499,
  soundAlerts: true,
  whatsappAlerts: true,
};

export const AdminContext = createContext(null);

export const readAndCompressImageFile = (file, onDone, maxSize = 800) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rawResult = reader.result;
    if (typeof rawResult !== 'string') return;
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(1, maxSize / Math.max(img.width, img.height));
      const targetW = Math.max(1, Math.round(img.width * ratio));
      const targetH = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        onDone(rawResult);
        return;
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      onDone(canvas.toDataURL(mime, 0.84));
    };
    img.onerror = () => onDone(rawResult);
    img.src = rawResult;
  };
  reader.readAsDataURL(file);
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return ctx;
};
