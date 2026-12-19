export const MENU_CATEGORIES = [
  {
    id: 'biryani',
    eyebrow: 'WOOD-FIRED DUM BIRIYANI',
    title: 'Biriyani',
    image: '/biryani-hero.png',
    items: [
      {
        id: 'chicken-biriyani',
        name: 'Chicken Biriyani',
        desc: 'Saffron & elachi dum rice, spiced chicken, egg, raita & brinjal salna',
        price: 180,
      },
      {
        id: 'beef-biriyani',
        name: 'Beef Biriyani',
        desc: 'Slow-braised tender beef folded into aromatic ghee-kissed dum rice, raita & salna',
        price: 190,
      },
    ],
  },
  {
    id: 'parotta',
    eyebrow: 'SIZZLING IRON TAWA',
    title: 'Parotta & Kothu',
    image: '/parotta-cutout.png',
    items: [
      {
        id: 'parotta',
        name: 'Parotta',
        desc: 'Hand-beaten multi-layered flaky parotta served hot with house salna',
        price: 40,
      },
      {
        id: 'mutta-parotta',
        name: 'Mutta Parotta',
        desc: 'Shredded tawa parotta scrambled hot with farm eggs, curry leaves & salna',
        price: 110,
      },
      {
        id: 'chicken-parotta',
        name: 'Chicken Parotta',
        desc: 'Chopped flaky parotta tossed loud & hot with spiced chicken, egg & gravy',
        price: 160,
      },
      {
        id: 'beef-kothu-parotta',
        name: 'Beef Kothu Parotta',
        desc: 'Sizzling tawa-chopped parotta with tender spiced beef, egg & salna',
        price: 180,
      },
      {
        id: 'veg-parotta',
        name: 'Veg Parotta',
        desc: 'Tawa-tossed shredded parotta with spiced vegetables, onions & kurma',
        price: 90,
      },
    ],
  },
  {
    id: 'starters',
    eyebrow: 'CRISP FRY & ROASTS',
    title: '65, Chilly & Chukka',
    image: '/chilly-cutout.png',
    items: [
      {
        id: 'chicken-65',
        name: 'Chicken 65',
        desc: 'Marinated ginger-garlic fried chicken with crunchy spice crust & curry leaves',
        price: 150,
      },
      {
        id: 'chicken-chukka',
        name: 'Chicken Chukka',
        desc: 'Slow-roasted dry chicken tossed in freshly cracked pepper, shallots & curry leaves',
        price: 170,
      },
      {
        id: 'beef-chilly',
        name: 'Beef Chilly',
        desc: 'Crispy fried tender beef strips tossed with green chillies, garlic & curry leaves',
        price: 160,
      },
      {
        id: 'beef-chukka',
        name: 'Beef Chukka',
        desc: 'Traditional Tamil style dry beef roast with crushed pepper, fennel & shallots',
        price: 180,
      },
    ],
  },
  {
    id: 'gravy',
    eyebrow: 'SLOW-SIMMERED CURRIES',
    title: 'Gravy',
    image: '/gravy-cutout.png',
    items: [
      {
        id: 'chicken-gravy',
        name: 'Chicken Gravy',
        desc: 'Signature roasted-spice chicken curry built for parotta, dosa & rice',
        price: 160,
      },
      {
        id: 'beef-gravy',
        name: 'Beef Gravy',
        desc: 'Rich slow-simmered beef curry with roasted coriander, pepper & curry leaves',
        price: 170,
      },
    ],
  },
  {
    id: 'tiffin',
    eyebrow: 'FRESH TAWA & STEAMER',
    title: 'Dosa, Idly & Appam',
    image: '/dosa.png',
    items: [
      {
        id: 'dosa',
        name: 'Dosa',
        desc: 'Crisp golden fermented rice-lentil dosa served hot with sambar & chutneys',
        price: 50,
      },
      {
        id: 'idly',
        name: 'Idly',
        desc: 'Soft, fluffy steamed rice cakes served with sambar & fresh coconut chutney',
        price: 40,
      },
      {
        id: 'appam',
        name: 'Appam',
        desc: 'Lacy-edged soft rice hopper served warm with coconut milk or salna',
        price: 50,
      },
      {
        id: 'muttai-appam',
        name: 'Muttai Appam',
        desc: 'Crisp-edged appam topped with farm egg, cracked black pepper & curry leaves',
        price: 70,
      },
    ],
  },
  {
    id: 'eggs',
    eyebrow: 'HOT FROM THE TAWA',
    title: 'Egg Specials',
    image: '/omlette-cutout.png',
    items: [
      {
        id: 'omlette',
        name: 'Omlette',
        desc: 'Fluffy tawa-cooked egg omlette with finely chopped onions, chillies & pepper',
        price: 35,
      },
      {
        id: 'off-boil',
        name: 'Off Boil',
        desc: 'Classic street-style soft sunny-side-up half boil finished with pepper & salt',
        price: 25,
      },
    ],
  },
];

const CATEGORY_CUSTOMIZATIONS = {
  biryani: {
    portions: [
      { id: 'regular', label: 'Regular Plate', price: 0 },
      { id: 'jumbo', label: 'Full Jumbo Pack', price: 60 },
      { id: 'mini-bucket', label: 'Mini Bucket (3 Serves)', price: 280 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Pollachi Spicy'],
    addons: [
      { id: 'extra-egg', label: 'Extra Boiled Egg', price: 20 },
      { id: 'extra-salna-raita', label: 'Extra Brinjal Salna & Raita', price: 25 },
      { id: 'chilly-topper', label: 'Chicken 65 Side Topper', price: 80 },
    ],
  },
  parotta: {
    portions: [
      { id: 'standard', label: 'Standard', price: 0 },
      { id: 'ghee-roast', label: 'Pure Ghee Finish', price: 20 },
      { id: 'jumbo-combo', label: 'Jumbo Portion', price: 50 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Pollachi Spicy'],
    addons: [
      { id: 'extra-chicken-salna', label: 'Extra Salna Cup', price: 30 },
      { id: 'side-omlette', label: 'Add Omlette', price: 35 },
    ],
  },
  starters: {
    portions: [
      { id: 'regular-plate', label: 'Regular Plate', price: 0 },
      { id: 'party-plate', label: 'Large Party Plate', price: 90 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Fiery Street Style'],
    addons: [
      { id: 'cashew-curryleaf', label: 'Extra Curry Leaves & Cashews', price: 25 },
      { id: 'mint-onion', label: 'Mint Dip & Onion Rings', price: 15 },
    ],
  },
  gravy: {
    portions: [
      { id: 'regular-bowl', label: 'Regular Bowl', price: 0 },
      { id: 'family-bowl', label: 'Family Bowl', price: 100 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Pepper Hot'],
    addons: [
      { id: 'pepper-tadka', label: 'Extra Pepper & Curry Leaf Tadka', price: 20 },
      { id: 'pair-parotta', label: 'Pair with Parotta', price: 40 },
    ],
  },
  tiffin: {
    portions: [
      { id: 'standard', label: 'Regular Serve', price: 0 },
      { id: 'ghee-roast', label: 'Pure Ghee Roast', price: 20 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Spicy Salna'],
    addons: [
      { id: 'extra-salna', label: 'Chicken / Beef Salna Cup', price: 35 },
      { id: 'extra-chutney', label: 'Extra Sambar & Chutney', price: 15 },
    ],
  },
  eggs: {
    portions: [
      { id: 'single', label: 'Single', price: 0 },
      { id: 'double', label: 'Double Egg', price: 25 },
    ],
    spiceLevels: ['Mild', 'Medium', 'Pepper Heavy'],
    addons: [
      { id: 'extra-salna-splash', label: 'Hot Salna Splash', price: 15 },
    ],
  },
};

export const getCustomizationConfig = (categoryId, item) => {
  const base = CATEGORY_CUSTOMIZATIONS[categoryId] || CATEGORY_CUSTOMIZATIONS.biryani;
  return {
    portions: item?.customPortions || base.portions,
    spiceLevels: base.spiceLevels,
    addons: base.addons,
  };
};

export const getDefaultCustomization = (categoryId, item) => {
  const config = getCustomizationConfig(categoryId, item);
  return {
    portion: config.portions[0],
    spiceLevel: config.spiceLevels[1] || config.spiceLevels[0],
    addons: [],
    note: '',
  };
};

export const getEffectiveDishPrice = (dish) => {
  const regularPrice = Number(dish?.price) || 0;
  const offerPrice = Number(dish?.offerPrice);
  if (Number.isFinite(offerPrice) && offerPrice > 0 && offerPrice < regularPrice) {
    return offerPrice;
  }
  return regularPrice;
};

export const hasDishOffer = (dish) => {
  const regularPrice = Number(dish?.price) || 0;
  const offerPrice = Number(dish?.offerPrice);
  return Number.isFinite(offerPrice) && offerPrice > 0 && offerPrice < regularPrice;
};

export const calculateCustomizedUnitPrice = (basePrice, customization) => {
  const portionDelta = customization?.portion?.price || 0;
  const addonsDelta = (customization?.addons || []).reduce(
    (sum, addon) => sum + addon.price,
    0
  );
  return basePrice + portionDelta + addonsDelta;
};

export const APP_CATEGORY_TABS = [
  { id: 'all', label: 'All', img: '/thali.png' },
  { id: 'biryani', label: 'Biriyani', img: '/biryani-hero.png' },
  { id: 'parotta', label: 'Parotta', img: '/parotta-cutout.png' },
  { id: 'starters', label: '65 & Chukka', img: '/chilly-cutout.png' },
  { id: 'gravy', label: 'Gravy', img: '/gravy-cutout.png' },
  { id: 'tiffin', label: 'Dosa & Idly', img: '/dosa.png' },
  { id: 'eggs', label: 'Eggs', img: '/omlette-cutout.png' },
];

export const DISH_PHOTO_OVERRIDES = {
  'chicken-biriyani': '/biryani-hero.jpg',
  'beef-biriyani': '/beef-biriyani.jpg',
  parotta: '/parotta.jpg',
  'mutta-parotta': '/mutta-parotta.jpg',
  'chicken-parotta': '/chicken-kothu-parotta.jpg',
  'beef-kothu-parotta': '/beef-kothu-parotta.jpg',
  'veg-parotta': '/veg-parotta.jpg',
  'chicken-65': '/chicken-65.jpg',
  'chicken-chukka': '/chicken-chukka.jpg',
  'beef-chilly': '/beef-chilly.jpg',
  'beef-chukka': '/beef-chukka.jpg',
  'chicken-gravy': '/chicken-gravy.jpg',
  'beef-gravy': '/beef-gravy.jpg',
  dosa: '/dosa-dish.jpg',
  idly: '/idly-dish.jpg',
  appam: '/appam.jpg',
  'muttai-appam': '/muttai-appam.jpg',
  omlette: '/omlette-cutout.png',
  'off-boil': '/off-boil.jpg',
};

const CATEGORY_DEFAULT_PHOTO = {
  biryani: '/biryani-hero.jpg',
  parotta: '/parotta.jpg',
  starters: '/chicken-65.jpg',
  gravy: '/chicken-gravy.jpg',
  tiffin: '/dosa-dish.jpg',
  eggs: '/omlette-cutout.png',
};

export const getDishPhoto = (itemId, categoryId, dishName = '') => {
  if (itemId && DISH_PHOTO_OVERRIDES[itemId]) {
    return DISH_PHOTO_OVERRIDES[itemId];
  }
  const haystack = `${itemId || ''} ${dishName || ''}`.toLowerCase();
  if (haystack.trim()) {
    const keywordMatches = [
      [['beef', 'bir'], '/beef-biriyani.jpg'],
      [['chicken', 'bir'], '/biryani-hero.jpg'],
      [['chicken', 'kothu'], '/chicken-kothu-parotta.jpg'],
      [['chicken', 'parotta'], '/chicken-kothu-parotta.jpg'],
      [['beef', 'kothu'], '/beef-kothu-parotta.jpg'],
      [['beef', 'parotta'], '/beef-kothu-parotta.jpg'],
      [['mutta', 'parotta'], '/mutta-parotta.jpg'],
      [['egg', 'parotta'], '/mutta-parotta.jpg'],
      [['veg', 'parotta'], '/veg-parotta.jpg'],
      [['parotta'], '/parotta.jpg'],
      [['beef', 'chill'], '/beef-chilly.jpg'],
      [['beef', 'chukk'], '/beef-chukka.jpg'],
      [['chicken', 'chukk'], '/chicken-chukka.jpg'],
      [['65'], '/chicken-65.jpg'],
      [['beef', 'gravy'], '/beef-gravy.jpg'],
      [['chicken', 'gravy'], '/chicken-gravy.jpg'],
      [['muttai', 'appam'], '/muttai-appam.jpg'],
      [['egg', 'appam'], '/muttai-appam.jpg'],
      [['appam'], '/appam.jpg'],
      [['idly'], '/idly-dish.jpg'],
      [['idli'], '/idly-dish.jpg'],
      [['dosa'], '/dosa-dish.jpg'],
      [['off', 'boil'], '/off-boil.jpg'],
      [['half', 'boil'], '/off-boil.jpg'],
      [['omlette'], '/omlette.jpg'],
      [['omelette'], '/omlette.jpg'],
    ];
    const found = keywordMatches.find(([tokens]) =>
      tokens.every((token) => haystack.includes(token))
    );
    if (found) return found[1];
  }
  return CATEGORY_DEFAULT_PHOTO[categoryId] || '/biryani-hero.jpg';
};

export const getCategoryMeta = (categoryId) =>
  MENU_CATEGORIES.find((cat) => cat.id === categoryId) || MENU_CATEGORIES[0];

export const findDishById = (itemId, categoryId) => {
  if (categoryId) {
    const cat = MENU_CATEGORIES.find((c) => c.id === categoryId);
    const found = cat?.items.find((item) => item.id === itemId);
    if (found) return { item: found, category: cat };
  }
  for (const cat of MENU_CATEGORIES) {
    const found = cat.items.find((item) => item.id === itemId);
    if (found) return { item: found, category: cat };
  }
  return null;
};

export const buildLineKey = (itemId, customization) => {
  const addonIds = (customization?.addons || [])
    .map((a) => a.id)
    .sort()
    .join(',');
  const note = (customization?.note || '').trim().toLowerCase();
  return `${itemId}__${customization?.portion?.id || 'default'}__${customization?.spiceLevel || 'medium'}__${addonIds}__${note}`;
};
