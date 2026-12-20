import React, { useMemo, useState } from 'react';
import {
  ClipboardList,
  Eye,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import { AdminModal, EmptyState } from '../../components/admin/AdminUI';
import { sendWhatsAppFileByUrl, sendWhatsAppMessage } from '../../utils/whatsappOrder';

const STATUS_BADGE_MAP = {
  Pending: 'admin-badge-gold',
  'In Progress': 'admin-badge-blue',
  Preparing: 'admin-badge-blue',
  'Out for Delivery': 'admin-badge-green',
  Ready: 'admin-badge-green',
  Delivered: 'admin-badge-muted',
};

const formatCustomization = (customization) => {
  if (!customization || typeof customization !== 'object') return '';
  const parts = [];
  if (customization.portion) parts.push(customization.portion);
  if (customization.spice) parts.push(`${customization.spice} Spice`);
  if (Array.isArray(customization.addons) && customization.addons.length > 0) {
    parts.push(customization.addons.map((a) => a.name || a).join(', '));
  }
  if (customization.notes) parts.push(customization.notes);
  return parts.join(' • ');
};

const parseItemsSummary = (summary) => {
  if (!summary || typeof summary !== 'string') return [];
  return summary
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(\d+)\s*[×xX]\s*(.+)$/);
      if (match) {
        return { qty: Number(match[1]), name: match[2].trim() };
      }
      return { qty: 1, name: part };
    });
};

const AdminOrders = () => {
  const { orders, settings, updateOrderStatus, syncStorefrontOrders } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [notifyToast, setNotifyToast] = useState('');

  const handleStatusChangeAndNotify = async (order, newStatus) => {
    updateOrderStatus(order.orderNumber, newStatus);
    const customerPhone = order.customer?.phone;
    if (!customerPhone) return;

    const invoiceUrl = `${window.location.origin}/invoice-${order.orderNumber}.pdf`;
    const fileName = `invoice-${order.orderNumber}.pdf`;
    const caption = `Invoice for Order ${order.orderNumber} - Total: ${settings.currencySymbol} ${order.grandTotal}`;
    const statusMsg = `📦 Order ${order.orderNumber} Status Update: ${newStatus}\nThank you for ordering with us!`;

    try {
      await sendWhatsAppFileByUrl(customerPhone, invoiceUrl, fileName, caption);
      await sendWhatsAppMessage(customerPhone, statusMsg);
      setNotifyToast(`Sent ${newStatus} status & PDF invoice to ${customerPhone}`);
      setTimeout(() => setNotifyToast(''), 4000);
    } catch (err) {
      console.error('Failed to send WhatsApp status/invoice:', err);
      setNotifyToast(`Status updated to ${newStatus} (WhatsApp notification failed)`);
      setTimeout(() => setNotifyToast(''), 4000);
    }
  };

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== 'All' && order.status !== statusFilter) return false;
      if (!q) return true;
      return (
        (order.orderNumber || '').toLowerCase().includes(q) ||
        (order.customer?.name || '').toLowerCase().includes(q) ||
        (order.customer?.phone || '').toLowerCase().includes(q) ||
        (order.itemsSummary || '').toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter]);

  const activeOrder = useMemo(() => {
    if (!selectedOrder) return null;
    return orders.find((o) => o.orderNumber === selectedOrder.orderNumber) || selectedOrder;
  }, [orders, selectedOrder]);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Live Orders</span>
          <h2 className="admin-page-title">CUSTOMER ORDERS</h2>
          <p className="admin-page-subtitle">
            Track placed orders, inspect menu items, and update kitchen status.
          </p>
        </div>
        <div className="admin-page-actions">
          <button type="button" className="admin-btn-ghost" onClick={syncStorefrontOrders}>
            <RefreshCw size={15} />
            Sync Orders
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-wrap">
          <Search size={15} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID, customer, phone, or dish..."
            className="admin-input"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="admin-select"
          style={{ width: 'auto', minWidth: '150px' }}
          aria-label="Filter orders by status"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
          <option value="Ready">Ready</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>

      <div className="admin-card">
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No matching orders"
            subtitle="Orders placed from the storefront checkout will appear here automatically."
          />
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Menus</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.orderNumber}>
                    <td
                      style={{
                        fontWeight: 700,
                        color: 'var(--color-saffron-gold)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {order.orderNumber}
                      <div
                        style={{
                          fontSize: '11px',
                          color: 'rgba(242, 226, 196, 0.55)',
                          fontWeight: 400,
                        }}
                      >
                        {order.createdAt}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: '#FFFFFF' }}>
                        {order.customer?.name || 'Guest'}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                        {order.customer?.phone || '—'}
                      </div>
                    </td>
                    <td style={{ maxWidth: '280px', fontSize: '12.5px' }}>
                      {Array.isArray(order.items) && order.items.length > 0
                        ? order.items.map((line) => `${line.qty}× ${line.name}`).join(', ')
                        : order.itemsSummary}
                    </td>
                    <td style={{ fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                      {settings.currencySymbol} {order.grandTotal}
                    </td>
                    <td>
                      <select
                        value={order.status}
                        aria-label={`Status for ${order.orderNumber}`}
                        onChange={(e) => handleStatusChangeAndNotify(order, e.target.value)}
                        className={`admin-select ${STATUS_BADGE_MAP[order.status] || ''}`}
                        style={{
                          width: 'auto',
                          padding: '5px 10px',
                          fontSize: '12px',
                          fontWeight: 600,
                          borderRadius: '9999px',
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <select
                          value={order.status}
                          aria-label={`Quick status action for ${order.orderNumber}`}
                          onChange={(e) => handleStatusChangeAndNotify(order, e.target.value)}
                          className="admin-select"
                          style={{
                            width: 'auto',
                            padding: '6px 10px',
                            fontSize: '12px',
                            fontWeight: 600,
                            borderRadius: '8px',
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                        <button
                          type="button"
                          className="admin-btn-ghost"
                          style={{ padding: '6px 12px', fontSize: '12px' }}
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={Boolean(activeOrder)}
        onClose={() => setSelectedOrder(null)}
        title={activeOrder ? `Order ${activeOrder.orderNumber}` : 'Order Details'}
        maxWidth={620}
      >
        {activeOrder && (
          <div style={{ display: 'grid', gap: '18px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <div style={{ fontSize: '11px', color: 'rgba(242, 226, 196, 0.6)' }}>
                  ORDER ID
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: 'var(--color-saffron-gold)',
                  }}
                >
                  {activeOrder.orderNumber}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  {activeOrder.createdAt}
                </div>
              </div>

              <select
                value={activeOrder.status}
                aria-label={`Update status for ${activeOrder.orderNumber}`}
                onChange={(e) => updateOrderStatus(activeOrder.orderNumber, e.target.value)}
                className={`admin-select ${STATUS_BADGE_MAP[activeOrder.status] || ''}`}
                style={{
                  width: 'auto',
                  padding: '6px 12px',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  borderRadius: '9999px',
                }}
              >
                <option value="Pending">Pending</option>
                <option value="Preparing">Preparing</option>
                <option value="Ready">Ready</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            <div
              style={{
                display: 'grid',
                gap: '8px',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.07)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', fontWeight: 600 }}>
                <User size={15} color="#d4af37" />
                {activeOrder.customer?.name || 'Guest'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'rgba(242, 226, 196, 0.8)' }}>
                <Phone size={14} color="#d4af37" />
                {activeOrder.customer?.phone || '—'}
              </div>
              {activeOrder.customer?.address && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: 'rgba(242, 226, 196, 0.75)' }}>
                  <MapPin size={14} color="#d4af37" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{activeOrder.customer.address}</span>
                </div>
              )}
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-saffron-gold)',
                  marginBottom: '10px',
                }}
              >
                <UtensilsCrossed size={14} />
                Ordered Menus ({activeOrder.totalItems || activeOrder.items?.length || 0} items)
              </div>

              {(() => {
                const displayItems =
                  Array.isArray(activeOrder.items) && activeOrder.items.length > 0
                    ? activeOrder.items
                    : parseItemsSummary(activeOrder.itemsSummary);

                return (
                  <div
                    className="admin-table-wrap"
                    style={{ maxHeight: '180px', overflowY: 'auto' }}
                  >
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th style={{ width: '48px' }}>#</th>
                          <th>Menu Item</th>
                          <th style={{ width: '70px', textAlign: 'center' }}>Qty</th>
                          <th style={{ width: '110px', textAlign: 'right' }}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {displayItems.map((line, idx) => {
                          const customText = formatCustomization(line.customization);
                          const hasPrice = typeof line.unitPrice === 'number';
                          const lineTotal = hasPrice
                            ? line.unitPrice * (Number(line.qty) || 1)
                            : null;
                          return (
                            <tr key={`${line.id || line.name}-${idx}`}>
                              <td style={{ fontWeight: 700, color: 'var(--color-saffron-gold)' }}>
                                {idx + 1}
                              </td>
                              <td>
                                <div style={{ fontWeight: 600, color: '#FFFFFF', fontSize: '13.5px' }}>
                                  {line.name}
                                </div>
                                {customText && (
                                  <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)', marginTop: '2px' }}>
                                    {customText}
                                  </div>
                                )}
                                {hasPrice && (
                                  <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.55)', marginTop: '2px' }}>
                                    {settings.currencySymbol} {line.unitPrice} each
                                  </div>
                                )}
                              </td>
                              <td style={{ textAlign: 'center', fontWeight: 600, color: '#FFFFFF' }}>
                                {line.qty}
                              </td>
                              <td style={{ textAlign: 'right', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                                {lineTotal !== null ? `${settings.currencySymbol} ${lineTotal}` : '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'rgba(242, 226, 196, 0.8)' }}>
                Grand Total
              </span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-saffron-gold)' }}>
                {settings.currencySymbol} {activeOrder.grandTotal}
              </span>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
};

export default AdminOrders;
