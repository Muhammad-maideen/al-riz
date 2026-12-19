import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';

const lazyWithRetry = (importer) =>
  lazy(() =>
    importer().catch((err) => {
      const hasReloaded = sessionStorage.getItem('alriz_chunk_reload');
      if (!hasReloaded) {
        sessionStorage.setItem('alriz_chunk_reload', '1');
        window.location.reload();
        return new Promise(() => {});
      }
      sessionStorage.removeItem('alriz_chunk_reload');
      throw err;
    })
  );

const DashboardLayout = lazyWithRetry(() => import('../layouts/DashboardLayout'));
const Menu = lazyWithRetry(() => import('../pages/Menu'));
const BookTable = lazyWithRetry(() => import('../pages/BookTable'));
const ProfilePage = lazyWithRetry(() => import('../pages/ProfilePage'));
const About = lazyWithRetry(() => import('../pages/About'));
const Contact = lazyWithRetry(() => import('../pages/Contact'));
const AdminDashboard = lazyWithRetry(() => import('../pages/admin/AdminDashboard'));
const AdminOrders = lazyWithRetry(() => import('../pages/admin/AdminOrders'));
const AdminCategories = lazyWithRetry(() => import('../pages/admin/AdminCategories'));
const AdminDishes = lazyWithRetry(() => import('../pages/admin/AdminDishes'));
const AdminCombos = lazyWithRetry(() => import('../pages/admin/AdminCombos'));
const AdminOffers = lazyWithRetry(() => import('../pages/admin/AdminOffers'));
const AdminCoupons = lazyWithRetry(() => import('../pages/admin/AdminCoupons'));
const AdminCustomers = lazyWithRetry(() => import('../pages/admin/AdminCustomers'));
const AdminSettings = lazyWithRetry(() => import('../pages/admin/AdminSettings'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#06301b' }} />}>
      <Routes>
      <Route path="/admin" element={<DashboardLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="dishes" element={<AdminDishes />} />
        <Route path="combos" element={<AdminCombos />} />
        <Route path="offers" element={<AdminOffers />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="book" element={<BookTable />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <div style={{ padding: '120px 5% 48px', minHeight: '50vh', textAlign: 'center' }}>
              <h1 className="text-display" style={{ fontSize: 'clamp(48px, 8vw, 90px)', marginBottom: '18px' }}>
                PAGE NOT FOUND
              </h1>
              <p style={{ color: 'var(--color-muted-cream)', marginBottom: '28px', fontSize: '16px' }}>
                Head back to Al-Riz Biriyani — newly opening in Pollachi — to explore our menu or book your orders.
              </p>
              <Link to="/" className="btn-primary">BACK TO HOME</Link>
            </div>
          }
        />
      </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
