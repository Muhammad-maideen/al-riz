import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  ShoppingBag,
  UtensilsCrossed,
  TicketPercent,
  TrendingUp,
  ArrowUpRight,
  Plus,
  Flame,
  RefreshCw,
} from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import { getEffectiveDishPrice } from '../../data/menuData';

const WEEKLY_SALES = [
  { day: 'Mon', revenue: 14200, orders: 34 },
  { day: 'Tue', revenue: 16800, orders: 41 },
  { day: 'Wed', revenue: 15400, orders: 38 },
  { day: 'Thu', revenue: 19600, orders: 47 },
  { day: 'Fri', revenue: 26400, orders: 64 },
  { day: 'Sat', revenue: 31800, orders: 79 },
  { day: 'Sun', revenue: 34500, orders: 86 },
];

const STATUS_BADGE_MAP = {
  Pending: 'admin-badge-gold',
  Preparing: 'admin-badge-blue',
  Ready: 'admin-badge-green',
  Delivered: 'admin-badge-green',
};

const AdminDashboard = () => {
  const {
    categories,
    dishes,
    combos,
    offers,
    coupons,
    orders,
    settings,
    updateOrderStatus,
    syncStorefrontOrders,
  } = useAdmin();

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + (Number(o.grandTotal) || 0), 0),
    [orders]
  );

  const pendingOrdersCount = useMemo(
    () => orders.filter((o) => o.status !== 'Delivered').length,
    [orders]
  );

  const activeOffersCount = useMemo(
    () => offers.filter((o) => o.active).length,
    [offers]
  );

  const activeCouponsCount = useMemo(
    () => coupons.filter((c) => c.active).length,
    [coupons]
  );

  const availableDishesCount = useMemo(
    () => dishes.filter((d) => d.available).length,
    [dishes]
  );

  const categoryBreakdown = useMemo(() => {
    const total = Math.max(dishes.length, 1);
    return categories.map((cat) => {
      const count = dishes.filter((d) => d.categoryId === cat.id).length;
      return {
        ...cat,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [categories, dishes]);

  const maxWeeklyRevenue = Math.max(...WEEKLY_SALES.map((d) => d.revenue));
  const featuredDishes = useMemo(
    () => dishes.filter((d) => d.featured).slice(0, 5),
    [dishes]
  );

  return (
    <div>
      {/* Header row with quick actions */}
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            KITCHEN OVERVIEW
          </h2>
          <p className="admin-section-subtitle">
            {settings.cityLabel} • Live tracking for orders, menu catalog, combos &amp; promotions
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            onClick={syncStorefrontOrders}
            className="admin-btn admin-btn-ghost"
          >
            <RefreshCw size={15} />
            Sync Orders
          </button>
          <Link to="/admin/dishes" className="admin-btn admin-btn-primary">
            <Plus size={16} />
            Add Dish
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span className="admin-kpi-label">Order Revenue</span>
            <span className="admin-kpi-icon">
              <IndianRupee size={18} />
            </span>
          </div>
          <div className="admin-kpi-value">
            {settings.currencySymbol} {totalRevenue.toLocaleString('en-IN')}
          </div>
          <div className="admin-kpi-meta">
            <TrendingUp size={14} />
            <span>From {orders.length} active &amp; recent orders</span>
          </div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span className="admin-kpi-label">Kitchen Queue</span>
            <span className="admin-kpi-icon">
              <ShoppingBag size={18} />
            </span>
          </div>
          <div className="admin-kpi-value">{pendingOrdersCount}</div>
          <div className="admin-kpi-meta" style={{ color: 'var(--color-saffron-gold)' }}>
            <Flame size={14} />
            <span>{orders.length} total orders logged</span>
          </div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span className="admin-kpi-label">Menu Dishes</span>
            <span className="admin-kpi-icon">
              <UtensilsCrossed size={18} />
            </span>
          </div>
          <div className="admin-kpi-value">{dishes.length}</div>
          <div className="admin-kpi-meta">
            <span>
              {availableDishesCount} in stock across {categories.length} categories
            </span>
          </div>
        </div>

        <div className="admin-kpi-card">
          <div className="admin-kpi-top">
            <span className="admin-kpi-label">Combos &amp; Promos</span>
            <span className="admin-kpi-icon">
              <TicketPercent size={18} />
            </span>
          </div>
          <div className="admin-kpi-value">
            {combos.length + activeOffersCount + activeCouponsCount}
          </div>
          <div className="admin-kpi-meta" style={{ color: 'var(--color-turmeric-glow)' }}>
            <span>
              {combos.length} combos • {activeOffersCount} offers • {activeCouponsCount} coupons
            </span>
          </div>
        </div>
      </div>

      {/* Analytics + Category Distribution */}
      <div className="admin-dashboard-grid">
        <div className="admin-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '18px',
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '21px', color: '#FFFFFF' }}>
                WEEKLY DUM &amp; TAWA SALES
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Daily revenue trend across 11 AM &amp; 7 PM batches
              </p>
            </div>
            <span className="admin-badge admin-badge-gold">+18.4% vs last week</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '10px',
              alignItems: 'end',
              height: '190px',
              paddingTop: '14px',
            }}
          >
            {WEEKLY_SALES.map((item) => {
              const heightPct = Math.max(18, Math.round((item.revenue / maxWeeklyRevenue) * 100));
              return (
                <div
                  key={item.day}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                    gap: '8px',
                  }}
                >
                  <span style={{ fontSize: '10.5px', color: 'rgba(242, 226, 196, 0.72)' }}>
                    {settings.currencySymbol}{(item.revenue / 1000).toFixed(1)}k
                  </span>
                  <div
                    title={`${item.day}: ${settings.currencySymbol}${item.revenue} (${item.orders} orders)`}
                    style={{
                      width: '100%',
                      maxWidth: '38px',
                      height: `${heightPct}%`,
                      borderRadius: '10px 10px 4px 4px',
                      background:
                        item.day === 'Sun' || item.day === 'Sat'
                          ? 'linear-gradient(180deg, #F2D272 0%, #F2A81D 100%)'
                          : 'linear-gradient(180deg, rgba(242, 168, 29, 0.72) 0%, rgba(19, 59, 36, 0.95) 100%)',
                    }}
                  />
                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#FFFFFF' }}>
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="admin-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '21px', color: '#FFFFFF' }}>
              CATEGORY MIX
            </h3>
            <Link
              to="/admin/categories"
              style={{
                fontSize: '12px',
                color: 'var(--color-saffron-gold)',
                textDecoration: 'none',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Manage <ArrowUpRight size={13} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
            {categoryBreakdown.map((cat) => (
              <div key={cat.id}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '12.5px',
                    marginBottom: '5px',
                  }}
                >
                  <span style={{ color: '#FFFFFF', fontWeight: 500 }}>{cat.title}</span>
                  <span style={{ color: 'var(--color-saffron-gold)', fontWeight: 700 }}>
                    {cat.count} dishes ({cat.percent}%)
                  </span>
                </div>
                <div
                  style={{
                    height: '8px',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${cat.percent}%`,
                      height: '100%',
                      borderRadius: '9999px',
                      background: 'linear-gradient(90deg, #F2A81D, #F2D272)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Featured Dishes */}
      <div className="admin-dashboard-grid" style={{ gridTemplateColumns: '1.7fr 1fr' }}>
        <div className="admin-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '21px', color: '#FFFFFF' }}>
                RECENT CUSTOMER ORDERS
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Includes orders placed via Book Orders checkout
              </p>
            </div>
            <span className="admin-badge admin-badge-green">{orders.length} Orders</span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 7).map((order) => (
                  <tr key={order.orderNumber}>
                    <td style={{ fontWeight: 700, color: 'var(--color-saffron-gold)', whiteSpace: 'nowrap' }}>
                      {order.orderNumber}
                      <div style={{ fontSize: '10.5px', color: 'rgba(242, 226, 196, 0.55)', fontWeight: 400 }}>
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
                    <td style={{ maxWidth: '240px', fontSize: '12.5px' }}>{order.itemsSummary}</td>
                    <td style={{ fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                      {settings.currencySymbol} {order.grandTotal}
                    </td>
                    <td>
                      <select
                        value={order.status}
                        aria-label={`Status for ${order.orderNumber}`}
                        onChange={(e) => updateOrderStatus(order.orderNumber, e.target.value)}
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
                        <option value="Preparing">Preparing</option>
                        <option value="Ready">Ready</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '21px', color: '#FFFFFF' }}>
              SIGNATURE DISHES
            </h3>
            <Link
              to="/admin/dishes"
              style={{
                fontSize: '12px',
                color: 'var(--color-saffron-gold)',
                textDecoration: 'none',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              View All <ArrowUpRight size={13} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {featuredDishes.map((dish) => (
              <div
                key={dish.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '9px 10px',
                  borderRadius: '12px',
                  background: 'rgba(4, 18, 10, 0.72)',
                }}
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {dish.name}
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(242, 226, 196, 0.65)' }}>
                    {dish.tag || 'House Favorite'}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-salmond)',
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--color-saffron-gold)',
                  }}
                >
                  {settings.currencySymbol}{getEffectiveDishPrice(dish)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
