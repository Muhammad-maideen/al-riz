import { buildGoogleMapsPinUrl } from './pollachiDelivery.js';

export const OWNER_DEFAULT_WHATSAPP = '916379074068';

export const normalizeWhatsAppNumber = (rawPhone, fallback = OWNER_DEFAULT_WHATSAPP) => {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return fallback;
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  if (digits.length >= 11) return digits;
  return fallback;
};

export const formatDisplayPhone = (rawPhone) => {
  const normalized = normalizeWhatsAppNumber(rawPhone);
  if (normalized.length === 12 && normalized.startsWith('91')) {
    return `+91 ${normalized.slice(2, 7)} ${normalized.slice(7)}`;
  }
  return `+${normalized}`;
};

export const formatWhatsAppOrderMessage = ({
  orderNumber,
  customer,
  items,
  grandTotal,
  orderDate,
  orderTime,
}) => {
  const now = new Date();
  const formattedDate =
    orderDate ||
    now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  const formattedTime =
    orderTime ||
    now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

  const location = customer?.location;
  const mapPinUrl =
    location?.lat != null && location?.lng != null
      ? buildGoogleMapsPinUrl(location.lat, location.lng)
      : '';

  const lines = [
    '🍽️ NEW FOOD ORDER',
    ...(orderNumber ? [`🆔 Order ID: ${orderNumber}`] : []),
    '',
    '📋 Customer Details:',
    `Name: ${customer?.name || ''}`,
    `Mobile: ${customer?.phone || ''}`,
    `Address: ${customer?.address || ''}`,
    'Delivery: Free Delivery (Pollachi Town Limit)',
    ...(mapPinUrl ? [`Map Pin: ${mapPinUrl}`] : []),
    '',
    '🛒 Order Details:',
  ];

  (items || []).forEach((line, index) => {
    const lineTotal = line.unitPrice * line.qty;
    lines.push(`${index + 1}. ${line.item.name} × ${line.qty} – ₹${lineTotal}`);

    const details = [];
    if (line.customization?.portion?.label && line.customization.portion.price > 0) {
      details.push(line.customization.portion.label);
    }
    if (line.customization?.addons?.length > 0) {
      details.push(line.customization.addons.map((a) => `+ ${a.label}`).join(', '));
    }
    if (line.customization?.note) {
      details.push(`Note: ${line.customization.note}`);
    }
    if (details.length > 0) {
      lines.push(`   (${details.join(' | ')})`);
    }
  });

  lines.push('');
  lines.push(`💰 Total Amount: ₹${grandTotal}`);
  lines.push('');
  lines.push(`📅 Order Date: ${formattedDate}`);
  lines.push(`⏰ Order Time: ${formattedTime}`);
  lines.push('');
  lines.push('Thank you for your order!');

  return lines.join('\n');
};

export const buildWhatsAppOrderUrl = (order, targetPhone = OWNER_DEFAULT_WHATSAPP) => {
  const normalizedTarget = normalizeWhatsAppNumber(targetPhone);
  const message = formatWhatsAppOrderMessage(order);
  return `https://wa.me/${normalizedTarget}?text=${encodeURIComponent(message)}`;
};
