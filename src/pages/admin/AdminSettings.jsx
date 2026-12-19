import React, { useState } from 'react';
import { Save, RotateCcw, Store, Clock, IndianRupee, Bell, ShieldCheck, Eye, EyeOff, KeyRound } from 'lucide-react';
import {
  useAdmin,
  DEFAULT_ADMIN_SETTINGS,
  getAdminCredentials,
  saveAdminCredentials,
} from '../../context/useAdmin';
import { ToggleSwitch, ConfirmDialog } from '../../components/admin/AdminUI';

const AdminSettings = () => {
  const { settings, updateSettings, resetDemoData } = useAdmin();
  const [form, setForm] = useState(settings);
  const [confirmReset, setConfirmReset] = useState(false);

  const [savedCreds, setSavedCreds] = useState(() => getAdminCredentials());
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [credForm, setCredForm] = useState(() => ({
    username: getAdminCredentials().username,
    newPassword: '',
    confirmPassword: '',
  }));
  const [credFeedback, setCredFeedback] = useState({ type: '', message: '' });

  const handleUpdateCredentials = () => {
    const trimmedUser = credForm.username.trim();
    if (!trimmedUser) {
      setCredFeedback({ type: 'error', message: 'Username cannot be empty.' });
      return;
    }
    if (!credForm.newPassword || credForm.newPassword.length < 4) {
      setCredFeedback({ type: 'error', message: 'New password must be at least 4 characters.' });
      return;
    }
    if (credForm.newPassword !== credForm.confirmPassword) {
      setCredFeedback({ type: 'error', message: 'New password and confirm password do not match.' });
      return;
    }

    const updated = saveAdminCredentials({
      username: trimmedUser,
      password: credForm.newPassword,
    });
    setSavedCreds(updated);
    setCredForm({
      username: updated.username,
      newPassword: '',
      confirmPassword: '',
    });
    setCredFeedback({ type: 'success', message: 'Admin login credentials updated successfully.' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      gstPercent: Number(form.gstPercent) || 0,
      packagingFee: Number(form.packagingFee) || 0,
      minOrderAmount: Number(form.minOrderAmount) || 0,
      freeDeliveryAbove: Number(form.freeDeliveryAbove) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            KITCHEN &amp; STORE SETTINGS
          </h2>
          <p className="admin-section-subtitle">
            Configure Al-Riz Biriyani outlet details, dum batch schedules, taxes &amp; order preferences
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="admin-btn admin-btn-danger"
          >
            <RotateCcw size={15} />
            Reset Demo Data
          </button>
          <button type="submit" className="admin-btn admin-btn-primary">
            <Save size={15} />
            Save Settings
          </button>
        </div>
      </div>

      <div className="admin-dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Restaurant Profile */}
        <section className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span className="admin-kpi-icon">
              <Store size={18} />
            </span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '20px', color: '#FFFFFF' }}>
                RESTAURANT PROFILE
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Public brand identity &amp; contact details
              </p>
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-form-full">
              <label className="admin-label">Restaurant Name</label>
              <input
                type="text"
                value={form.restaurantName}
                onChange={(e) => setForm((p) => ({ ...p, restaurantName: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Location Badge</label>
              <input
                type="text"
                value={form.cityLabel}
                onChange={(e) => setForm((p) => ({ ...p, cityLabel: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Order Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">WhatsApp Number</label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label">Outlet Address</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                className="admin-input"
              />
            </div>
          </div>
        </section>

        {/* Kitchen Timings & Operations */}
        <section className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span className="admin-kpi-icon">
              <Clock size={18} />
            </span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '20px', color: '#FFFFFF' }}>
                KITCHEN &amp; DUM TIMINGS
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Batch schedule &amp; online ordering availability
              </p>
            </div>
          </div>

          <div className="admin-form-grid">
            <div>
              <label className="admin-label">Opening Hours</label>
              <input
                type="text"
                value={form.openingHours}
                onChange={(e) => setForm((p) => ({ ...p, openingHours: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Fresh Dum Batches</label>
              <input
                type="text"
                value={form.dumBatches}
                onChange={(e) => setForm((p) => ({ ...p, dumBatches: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div
              className="admin-form-full"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  Kitchen Open for Orders
                </div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  Pause incoming orders anytime during batch changeover
                </div>
              </div>
              <ToggleSwitch
                checked={form.kitchenOpen}
                onChange={() => setForm((p) => ({ ...p, kitchenOpen: !p.kitchenOpen }))}
                label="Kitchen Open"
              />
            </div>

            <div
              className="admin-form-full"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  Accept Takeaway &amp; Parcel Pre-Orders
                </div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  Allow customers to reserve 11 AM &amp; 7 PM batches
                </div>
              </div>
              <ToggleSwitch
                checked={form.acceptPreOrders}
                onChange={() => setForm((p) => ({ ...p, acceptPreOrders: !p.acceptPreOrders }))}
                label="Accept Pre-Orders"
              />
            </div>

            <div
              className="admin-form-full"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  Accept Family &amp; Party Bucket Orders
                </div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  Enable 4–5 &amp; 7–8 serve bucket biryani bookings
                </div>
              </div>
              <ToggleSwitch
                checked={form.acceptBucketOrders}
                onChange={() => setForm((p) => ({ ...p, acceptBucketOrders: !p.acceptBucketOrders }))}
                label="Accept Bucket Orders"
              />
            </div>
          </div>
        </section>

        {/* Billing & Fees */}
        <section className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span className="admin-kpi-icon">
              <IndianRupee size={18} />
            </span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '20px', color: '#FFFFFF' }}>
                PRICING, GST &amp; DELIVERY
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Tax rates, parcel packaging &amp; minimum checkout thresholds
              </p>
            </div>
          </div>

          <div className="admin-form-grid">
            <div>
              <label className="admin-label">Currency Symbol</label>
              <input
                type="text"
                value={form.currencySymbol}
                onChange={(e) => setForm((p) => ({ ...p, currencySymbol: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">GST (%)</label>
              <input
                type="number"
                min="0"
                max="28"
                value={form.gstPercent}
                onChange={(e) => setForm((p) => ({ ...p, gstPercent: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Parcel Packaging Fee ({form.currencySymbol})</label>
              <input
                type="number"
                min="0"
                value={form.packagingFee}
                onChange={(e) => setForm((p) => ({ ...p, packagingFee: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div>
              <label className="admin-label">Minimum Order ({form.currencySymbol})</label>
              <input
                type="number"
                min="0"
                value={form.minOrderAmount}
                onChange={(e) => setForm((p) => ({ ...p, minOrderAmount: e.target.value }))}
                className="admin-input"
              />
            </div>

            <div className="admin-form-full">
              <label className="admin-label">Free Delivery Above ({form.currencySymbol})</label>
              <input
                type="number"
                min="0"
                value={form.freeDeliveryAbove}
                onChange={(e) => setForm((p) => ({ ...p, freeDeliveryAbove: e.target.value }))}
                className="admin-input"
              />
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="admin-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span className="admin-kpi-icon">
              <Bell size={18} />
            </span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '20px', color: '#FFFFFF' }}>
                ALERTS &amp; NOTIFICATIONS
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Kitchen counter alerts for new orders &amp; WhatsApp pings
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  Kitchen Sound Alerts
                </div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  Play chime when a new customer order arrives
                </div>
              </div>
              <ToggleSwitch
                checked={form.soundAlerts}
                onChange={() => setForm((p) => ({ ...p, soundAlerts: !p.soundAlerts }))}
                label="Sound alerts"
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                  WhatsApp Order Summaries
                </div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                  Send instant order ticket notifications to {form.whatsapp}
                </div>
              </div>
              <ToggleSwitch
                checked={form.whatsappAlerts}
                onChange={() => setForm((p) => ({ ...p, whatsappAlerts: !p.whatsappAlerts }))}
                label="WhatsApp alerts"
              />
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(4, 18, 10, 0.72)',
                fontSize: '12px',
                color: 'rgba(242, 226, 196, 0.78)',
                lineHeight: 1.55,
              }}
            >
              All changes in Categories, Dish, Combo, Offers, Coupons &amp; Settings are persisted in
              your browser&apos;s local storage so your admin edits survive page refreshes.
            </div>
          </div>
        </section>

        {/* Admin Login Credentials */}
        <section className="admin-card" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span className="admin-kpi-icon">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '20px', color: '#FFFFFF' }}>
                ADMIN LOGIN CREDENTIALS
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.65)' }}>
                View current admin panel login credentials or update your username &amp; password
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {/* Current Credentials Display */}
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
                border: '1px solid rgba(212, 175, 55, 0.18)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#d4af37', letterSpacing: '0.03em' }}>
                CURRENT CREDENTIALS
              </div>

              <div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)', marginBottom: '4px' }}>
                  Username
                </div>
                <div
                  style={{
                    padding: '9px 12px',
                    borderRadius: '8px',
                    background: 'rgba(4, 18, 10, 0.65)',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    fontFamily: 'monospace',
                  }}
                >
                  {savedCreds.username}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)', marginBottom: '4px' }}>
                  Password
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    background: 'rgba(4, 18, 10, 0.65)',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    fontFamily: 'monospace',
                  }}
                >
                  <span>
                    {showCurrentPassword ? savedCreds.password : '•'.repeat(savedCreds.password.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#d4af37',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: 0,
                    }}
                  >
                    {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Change Credentials Form */}
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'rgba(19, 59, 36, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF', letterSpacing: '0.03em' }}>
                CHANGE CREDENTIALS
              </div>

              <div>
                <label className="admin-label">New Username</label>
                <input
                  type="text"
                  value={credForm.username}
                  onChange={(e) => setCredForm((p) => ({ ...p, username: e.target.value }))}
                  placeholder="Enter new username"
                  className="admin-input"
                />
              </div>

              <div className="admin-form-grid">
                <div>
                  <label className="admin-label">New Password</label>
                  <input
                    type="password"
                    value={credForm.newPassword}
                    onChange={(e) => setCredForm((p) => ({ ...p, newPassword: e.target.value }))}
                    placeholder="Min 4 characters"
                    className="admin-input"
                  />
                </div>

                <div>
                  <label className="admin-label">Confirm Password</label>
                  <input
                    type="password"
                    value={credForm.confirmPassword}
                    onChange={(e) => setCredForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    placeholder="Re-enter password"
                    className="admin-input"
                  />
                </div>
              </div>

              {credFeedback.message && (
                <div
                  style={{
                    fontSize: '12.5px',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    background:
                      credFeedback.type === 'error'
                        ? 'rgba(220, 38, 38, 0.18)'
                        : 'rgba(22, 163, 74, 0.18)',
                    color: credFeedback.type === 'error' ? '#fca5a5' : '#86efac',
                  }}
                >
                  {credFeedback.message}
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={handleUpdateCredentials}
                  className="admin-btn admin-btn-primary"
                >
                  <KeyRound size={15} />
                  Update Credentials
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title="Reset Admin Data"
        message="Restore all categories, dishes, combos, offers, coupons, orders, and settings back to Al-Riz default demo data?"
        confirmLabel="Reset Data"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
          setForm({ ...DEFAULT_ADMIN_SETTINGS });
        }}
      />
    </form>
  );
};

export default AdminSettings;
