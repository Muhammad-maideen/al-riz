import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Copy,
  Sparkles,
  TicketPercent,
} from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import {
  AdminModal,
  ToggleSwitch,
  ConfirmDialog,
  StatusBadge,
  EmptyState,
} from '../../components/admin/AdminUI';

const BLANK_COUPON = {
  id: '',
  code: '',
  description: '',
  discountType: 'percentage',
  discountValue: 15,
  maxDiscount: 100,
  minOrder: 299,
  usedCount: 0,
  usageLimit: 100,
  expiryDate: '2026-12-31',
  active: true,
};

const AdminCoupons = () => {
  const {
    coupons,
    settings,
    saveCoupon,
    toggleCouponActive,
    deleteCoupon,
    showToast,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_COUPON);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return coupons.filter((cpn) => {
      if (statusFilter === 'active' && !cpn.active) return false;
      if (statusFilter === 'paused' && cpn.active) return false;
      if (!q) return true;
      return (
        cpn.code.toLowerCase().includes(q) ||
        cpn.description.toLowerCase().includes(q)
      );
    });
  }, [coupons, search, statusFilter]);

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm(BLANK_COUPON);
    setModalOpen(true);
  };

  const handleOpenEdit = (cpn) => {
    setEditingId(cpn.id);
    setForm({ ...cpn });
    setModalOpen(true);
  };

  const generateCode = () => {
    const suffix = Math.floor(10 + Math.random() * 89);
    const prefixes = ['ALRIZ', 'BIRYANI', 'POLLACHI', 'DUM', 'TAWA'];
    const pick = prefixes[Math.floor(Math.random() * prefixes.length)];
    setForm((prev) => ({ ...prev, code: `${pick}${suffix}` }));
  };

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Copied coupon code "${code}"`);
    } catch {
      showToast(`Coupon code: ${code}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanCode = form.code.trim().toUpperCase().replace(/\s+/g, '');
    if (!cleanCode) return;

    const id = editingId || `cpn-${cleanCode.toLowerCase()}-${Date.now().toString().slice(-4)}`;
    saveCoupon({
      ...form,
      id,
      code: cleanCode,
      description: form.description.trim(),
      discountValue: Math.max(1, Number(form.discountValue) || 0),
      maxDiscount: Math.max(0, Number(form.maxDiscount) || 0),
      minOrder: Math.max(0, Number(form.minOrder) || 0),
      usageLimit: Math.max(1, Number(form.usageLimit) || 1),
      usedCount: Number(form.usedCount) || 0,
    });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            COUPON CODES
          </h2>
          <p className="admin-section-subtitle">
            Generate promo codes, set minimum order rules &amp; monitor redemption limits
          </p>
        </div>
        <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          Create Coupon
        </button>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coupon code or description..."
            className="admin-search-input"
          />
        </div>

        <div className="admin-filter-pills">
          {[
            { id: 'all', label: `All (${coupons.length})` },
            { id: 'active', label: 'Active' },
            { id: 'paused', label: 'Paused' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setStatusFilter(pill.id)}
              className={`admin-filter-pill${statusFilter === pill.id ? ' is-active' : ''}`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={TicketPercent}
          title="No coupons found"
          subtitle="Create a coupon code such as ALRIZOPEN20 for your customers."
          action={
            <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
              <Plus size={15} /> Create Coupon
            </button>
          }
        />
      ) : (
        <div className="admin-card" style={{ padding: '6px 0' }}>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Coupon Code</th>
                  <th>Discount</th>
                  <th>Min Order</th>
                  <th>Usage</th>
                  <th>Expires</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((cpn) => {
                  const pct = Math.min(
                    100,
                    Math.round((cpn.usedCount / Math.max(cpn.usageLimit, 1)) * 100)
                  );
                  return (
                    <tr key={cpn.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <code
                            style={{
                              padding: '5px 11px',
                              borderRadius: '8px',
                              border: '1px dashed var(--color-saffron-gold)',
                              background: 'rgba(242, 168, 29, 0.1)',
                              color: 'var(--color-saffron-gold)',
                              fontWeight: 700,
                              fontSize: '13px',
                              letterSpacing: '0.08em',
                            }}
                          >
                            {cpn.code}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyCode(cpn.code)}
                            title="Copy code"
                            aria-label={`Copy ${cpn.code}`}
                            className="admin-icon-btn"
                          >
                            <Copy size={13} />
                          </button>
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)', marginTop: '5px' }}>
                          {cpn.description}
                        </div>
                      </td>

                      <td style={{ fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                        {cpn.discountType === 'percentage'
                          ? `${cpn.discountValue}% OFF`
                          : `${settings.currencySymbol}${cpn.discountValue} OFF`}
                        {cpn.discountType === 'percentage' && cpn.maxDiscount > 0 && (
                          <div style={{ fontSize: '11px', color: 'rgba(242, 226, 196, 0.6)', fontWeight: 400 }}>
                            Up to {settings.currencySymbol}{cpn.maxDiscount}
                          </div>
                        )}
                      </td>

                      <td style={{ whiteSpace: 'nowrap' }}>
                        {settings.currencySymbol} {cpn.minOrder}
                      </td>

                      <td style={{ minWidth: '130px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>
                          {cpn.usedCount} / {cpn.usageLimit}
                        </div>
                        <div
                          style={{
                            height: '6px',
                            borderRadius: '9999px',
                            background: 'rgba(255, 255, 255, 0.08)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              background: 'var(--color-saffron-gold)',
                            }}
                          />
                        </div>
                      </td>

                      <td style={{ whiteSpace: 'nowrap', fontSize: '12.5px' }}>{cpn.expiryDate}</td>

                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <ToggleSwitch
                            checked={cpn.active}
                            onChange={() => toggleCouponActive(cpn.id)}
                            label={`Toggle ${cpn.code}`}
                          />
                          <StatusBadge active={cpn.active} />
                        </div>
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(cpn)}
                            aria-label={`Edit ${cpn.code}`}
                            className="admin-icon-btn"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(cpn)}
                            aria-label={`Delete ${cpn.code}`}
                            className="admin-icon-btn is-danger"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminModal
        open={modalOpen}
        title={editingId ? 'Edit Coupon' : 'Create Coupon'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="admin-form-grid">
          <div className="admin-form-full">
            <label className="admin-label">Coupon Code *</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                required
                type="text"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value.toUpperCase() }))}
                placeholder="e.g. ALRIZOPEN20"
                className="admin-input"
                style={{ fontWeight: 700, letterSpacing: '0.08em' }}
              />
              <button
                type="button"
                onClick={generateCode}
                className="admin-btn admin-btn-ghost"
              >
                <Sparkles size={14} />
                Generate
              </button>
            </div>
          </div>

          <div className="admin-form-full">
            <label className="admin-label">Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short customer-facing note..."
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Discount Type</label>
            <select
              value={form.discountType}
              onChange={(e) => setForm((p) => ({ ...p, discountType: e.target.value }))}
              className="admin-select"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="flat">Flat Amount ({settings.currencySymbol})</option>
            </select>
          </div>

          <div>
            <label className="admin-label">
              Discount Value ({form.discountType === 'percentage' ? '%' : settings.currencySymbol}) *
            </label>
            <input
              required
              type="number"
              min="1"
              value={form.discountValue}
              onChange={(e) => setForm((p) => ({ ...p, discountValue: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Max Discount Cap ({settings.currencySymbol})</label>
            <input
              type="number"
              min="0"
              value={form.maxDiscount}
              onChange={(e) => setForm((p) => ({ ...p, maxDiscount: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Min Order Amount ({settings.currencySymbol})</label>
            <input
              type="number"
              min="0"
              value={form.minOrder}
              onChange={(e) => setForm((p) => ({ ...p, minOrder: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Total Usage Limit</label>
            <input
              type="number"
              min="1"
              value={form.usageLimit}
              onChange={(e) => setForm((p) => ({ ...p, usageLimit: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Expiry Date</label>
            <input
              type="date"
              value={form.expiryDate}
              onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div
            className="admin-form-full"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '12px',
              background: 'rgba(19, 59, 36, 0.45)',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
              Coupon Active
            </span>
            <ToggleSwitch
              checked={form.active}
              onChange={() => setForm((p) => ({ ...p, active: !p.active }))}
              label="Coupon active"
            />
          </div>

          <div
            className="admin-form-full"
            style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="admin-btn admin-btn-ghost"
            >
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {editingId ? 'Update Coupon' : 'Save Coupon'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Coupon"
        message={deleteTarget ? `Delete coupon code "${deleteTarget.code}"?` : ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCoupon(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default AdminCoupons;
