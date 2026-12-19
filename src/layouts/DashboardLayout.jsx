import React, { useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  UtensilsCrossed,
  Boxes,
  Percent,
  TicketPercent,
  Settings,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import '../styles/admin.css';

const PAGE_META = {
  '/admin': { title: 'Dashboard', subtitle: 'Overview of kitchen orders, revenue & menu activity' },
  '/admin/categories': { title: 'Categories', subtitle: 'Organize menu sections & display order' },
  '/admin/dishes': { title: 'Dish', subtitle: 'Manage dishes, pricing, photos & stock status' },
  '/admin/combos': { title: 'Combo', subtitle: 'Bundle biryani, parotta, 65 & phirni meal deals' },
  '/admin/offers': { title: 'Offers', subtitle: 'Configure seasonal banners & automatic discounts' },
  '/admin/coupons': { title: 'Coupons', subtitle: 'Create & track promo codes for customer checkout' },
  '/admin/settings': { title: 'Settings', subtitle: 'Restaurant profile, dum batch timings & fees' },
};

const DashboardLayout = () => {
  const { counts, settings, toast } = useAdmin();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const normalizedPath =
    pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const currentMeta = PAGE_META[normalizedPath] || PAGE_META['/admin'];

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/categories', label: 'Categories', icon: Layers, count: counts.categories },
    { to: '/admin/dishes', label: 'Dish', icon: UtensilsCrossed, count: counts.dishes },
    { to: '/admin/combos', label: 'Combo', icon: Boxes, count: counts.combos },
    { to: '/admin/offers', label: 'Offers', icon: Percent, count: counts.offers },
    { to: '/admin/coupons', label: 'Coupons', icon: TicketPercent, count: counts.coupons },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="admin-shell">
      <div
        className={`admin-sidebar-backdrop${mobileOpen ? ' is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Left Sidebar */}
      <aside
        className={`admin-sidebar${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}
        aria-label="Admin navigation"
      >
        <div className="admin-sidebar-brand">
          <Link to="/admin" className="admin-brand-link">
            <img src="/alriz-logo.png" alt="Al-Riz" className="admin-brand-logo" />
            <div className="admin-brand-text">
              <span className="admin-brand-title">AL-RIZ ADMIN</span>
              <span className="admin-brand-sub">Pollachi Kitchen</span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="admin-collapse-btn"
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>

          {mobileOpen && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="admin-mobile-menu-btn"
              style={{ display: 'inline-flex' }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="admin-nav-section-label">Modules</div>

        <nav className="admin-nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) => `admin-nav-item${isActive ? ' is-active' : ''}`}
              >
                <Icon size={18} strokeWidth={2.1} style={{ flexShrink: 0 }} />
                <span className="admin-nav-label">{item.label}</span>
                {typeof item.count === 'number' && (
                  <span className="admin-nav-count">{item.count}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-view-site-btn" title="View Live Storefront">
            <ExternalLink size={15} />
            {!collapsed && <span>View Live Site</span>}
          </Link>
        </div>
      </aside>

      {/* Right Content Workspace */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin menu"
              className="admin-mobile-menu-btn"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="admin-page-heading">{currentMeta.title}</h1>
              <div className="admin-breadcrumb">
                Admin / {currentMeta.title} • {settings.restaurantName}
              </div>
            </div>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-owner-chip">
              <span className="admin-owner-avatar">AR</span>
              <span>Al-Riz Admin</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`admin-toast${toast.tone === 'danger' ? ' is-danger' : ''}`}
          role="status"
        >
          {toast.tone === 'danger' ? (
            <AlertCircle size={17} color="#f87171" />
          ) : (
            <CheckCircle2 size={17} color="var(--color-saffron-gold)" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
