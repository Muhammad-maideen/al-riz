import React, { useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  Layers,
  UtensilsCrossed,
  Boxes,
  Percent,
  TicketPercent,
  Users,
  Settings,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { useAdmin, getAdminCredentials } from '../context/useAdmin';
import '../styles/admin.css';

const ADMIN_AUTH_KEY = 'alriz_admin_auth';

const PAGE_META = {
  '/admin': { title: 'Dashboard', subtitle: 'Overview of kitchen orders, revenue & menu activity' },
  '/admin/orders': { title: 'Orders', subtitle: 'View customer orders, menu items & update status' },
  '/admin/categories': { title: 'Categories', subtitle: 'Organize menu sections & display order' },
  '/admin/dishes': { title: 'Dish', subtitle: 'Manage dishes, pricing, photos & stock status' },
  '/admin/combos': { title: 'Combo', subtitle: 'Bundle biryani, parotta, 65 & phirni meal deals' },
  '/admin/offers': { title: 'Offers', subtitle: 'Configure seasonal banners & automatic discounts' },
  '/admin/coupons': { title: 'Coupons', subtitle: 'Create & track promo codes for customer checkout' },
  '/admin/customers': { title: 'Customers', subtitle: 'Registered customer profiles & delivery addresses' },
  '/admin/settings': { title: 'Settings', subtitle: 'Restaurant profile, dum batch timings & fees' },
};

const DashboardLayout = () => {
  const { counts, settings, toast } = useAdmin();
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true'
  );
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    const { username: validUsername, password: validPassword } = getAdminCredentials();
    if (username.trim() === validUsername && password === validPassword) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setAuthError('');
  };

  if (!isAuthenticated) {
    return (
      <div
        className="admin-shell"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <form
          onSubmit={handleLogin}
          style={{
            width: '100%',
            maxWidth: '380px',
            background: 'rgba(10, 46, 28, 0.95)',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            borderRadius: '16px',
            padding: '32px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <Lock size={20} color="#d4af37" />
            <h1 style={{ margin: 0, fontSize: '20px', color: '#f5efe0', fontWeight: 700 }}>
              Admin Login
            </h1>
          </div>
          <p style={{ margin: '0 0 24px', fontSize: '13px', color: '#b7c7bd' }}>
            Sign in to access Al-Riz Biriyani Admin Panel
          </p>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#d4af37', marginBottom: '6px' }}>
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,0,0,0.25)',
                color: '#fff',
                fontSize: '14px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#d4af37', marginBottom: '6px' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(0,0,0,0.25)',
                color: '#fff',
                fontSize: '14px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {authError && (
            <div
              style={{
                marginBottom: '16px',
                padding: '8px 12px',
                borderRadius: '8px',
                background: 'rgba(220, 38, 38, 0.15)',
                border: '1px solid rgba(220, 38, 38, 0.4)',
                color: '#fca5a5',
                fontSize: '13px',
              }}
            >
              {authError}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '11px',
              borderRadius: '8px',
              border: 'none',
              background: '#d4af37',
              color: '#06301b',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  const normalizedPath =
    pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const currentMeta = PAGE_META[normalizedPath] || PAGE_META['/admin'];

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/orders', label: 'Orders', icon: ClipboardList, count: counts.orders },
    { to: '/admin/categories', label: 'Categories', icon: Layers, count: counts.categories },
    { to: '/admin/dishes', label: 'Dish', icon: UtensilsCrossed, count: counts.dishes },
    { to: '/admin/combos', label: 'Combo', icon: Boxes, count: counts.combos },
    { to: '/admin/offers', label: 'Offers', icon: Percent, count: counts.offers },
    { to: '/admin/coupons', label: 'Coupons', icon: TicketPercent, count: counts.coupons },
    { to: '/admin/customers', label: 'Customers', icon: Users },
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
          <button
            type="button"
            onClick={handleLogout}
            className="admin-view-site-btn"
            title="Logout"
            style={{ width: '100%', cursor: 'pointer' }}
          >
            <LogOut size={15} />
            {!collapsed && <span>Logout</span>}
          </button>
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
