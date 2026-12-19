export const POLLACHI_CENTER = {
  lat: 10.6609,
  lng: 77.0048,
  label: 'Pollachi Town Center',
};

export const POLLACHI_TOWN_RADIUS_KM = 5;

export const POLLACHI_TOWN_AREAS = [
  {
    id: 'town-center',
    name: 'Pollachi Town',
    lat: 10.6609,
    lng: 77.0048,
    addressHint: 'Pollachi Town Center, Pollachi',
  },
  {
    id: 'mahalingapuram',
    name: 'Mahalingapuram',
    lat: 10.6542,
    lng: 77.0156,
    addressHint: 'Mahalingapuram, Pollachi',
  },
  {
    id: 'suleeswaranpatti',
    name: 'Suleeswaranpatti',
    lat: 10.6468,
    lng: 76.9965,
    addressHint: 'Suleeswaranpatti, Pollachi',
  },
  {
    id: 'makkinampatti',
    name: 'Makkinampatti',
    lat: 10.6806,
    lng: 77.0139,
    addressHint: 'Makkinampatti, Pollachi',
  },
  {
    id: 'vadakkipalayam-rd',
    name: 'Vadakkipalayam Rd',
    lat: 10.6685,
    lng: 76.9918,
    addressHint: 'Vadakkipalayam Road, Pollachi',
  },
  {
    id: 'udumalpet-rd',
    name: 'Udumalpet Rd',
    lat: 10.6531,
    lng: 77.0242,
    addressHint: 'Udumalpet Road, Pollachi',
  },
];

const toRad = (deg) => (deg * Math.PI) / 180;

export const calculateDistanceKm = (lat1, lng1, lat2, lng2) => {
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(earthRadiusKm * c * 10) / 10;
};

export const evaluatePollachiDelivery = (lat, lng) => {
  const distanceKm = calculateDistanceKm(
    POLLACHI_CENTER.lat,
    POLLACHI_CENTER.lng,
    lat,
    lng
  );
  return {
    distanceKm,
    withinTownLimit: distanceKm <= POLLACHI_TOWN_RADIUS_KM,
  };
};

export const buildGoogleMapsEmbedUrl = (lat, lng) =>
  `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

export const buildGoogleMapsPinUrl = (lat, lng) =>
  `https://maps.google.com/?q=${lat},${lng}`;
