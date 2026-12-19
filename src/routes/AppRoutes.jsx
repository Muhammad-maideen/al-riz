import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';

const DashboardLayout = lazy(() => import('../layouts/DashboardLayout'));
const Menu = lazy(() => import('../pages/Menu'));
const BookTable = lazy(() => import('../pages/BookTable'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminCategories = lazy(() => import('../pages/admin/AdminCategories'));
const AdminDishes = lazy(() => import('../pages/admin/AdminDishes'));
const AdminCombos = lazy(() => import('../pages/admin/AdminCombos'));
const AdminOffers = lazy(() => import('../pages/admin/AdminOffers'));
const AdminCoupons = lazy(() => import('../pages/admin/AdminCoupons'));
const AdminSettings = lazy(() => import('../pages/admin/AdminSettings'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#06301b' }} />}>
      <Routes>
      <Route path="/admin" element={<DashboardLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="dishes" element={<AdminDishes />} />
        <Route path="combos" element={<AdminCombos />} />
        <Route path="offers" element={<AdminOffers />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="book" element={<BookTable />} />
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
