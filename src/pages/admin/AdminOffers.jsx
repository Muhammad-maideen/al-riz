import React, { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Percent, Calendar } from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import {
  AdminModal,
  ToggleSwitch,
  ConfirmDialog,
  StatusBadge,
  EmptyState,
} from '../../components/admin/AdminUI';

const BLANK_OFFER = {
  id: '',
  title: '',
  subtitle: '',
  discountType: 'percentage',
  discountValue: 15,
  scope: 'all',
  minOrder: 250,
  startDate: '2026-12-01',
  endDate: '2026-12-31',
  badgeText: '15% OFF',
  active: true,
};

const AdminOffers = () => {
  const {
    offers,
    categories,
    settings,
    saveOffer,
    toggleOfferActive,
    deleteOffer,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_OFFER);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const scopeLabelMap = useMemo(() => {
    const map = { all: 'All Menu', combos: 'Combos Only' };
    categories.forEach((c) => {
      map[c.id] = c.title;
    });
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return offers.filter((offer) => {
      if (statusFilter === 'active' && !offer.active) return false;
      if (statusFilter === 'paused' && offer.active) return false;
      if (!q) return true;
      return (
        offer.title.toLowerCase().includes(q) ||
        offer.subtitle.toLowerCase().includes(q) ||
        offer.badgeText.toLowerCase().includes(q)
      );
    });
  }, [offers, search, statusFilter]);

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm(BLANK_OFFER);
    setModalOpen(true);
  };

  const handleOpenEdit = (offer) => {
    setEditingId(offer.id);
    setForm({ ...offer });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = form.title.trim();
    if (!cleanTitle) return;
    const id =
      editingId ||
      `offer-${cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    saveOffer({
      ...form,
      id,
      title: cleanTitle,
      subtitle: form.subtitle.trim(),
      badgeText: form.badgeText.trim().toUpperCase() || 'SPECIAL OFFER',
      discountValue: Number(form.discountValue) || 0,
      minOrder: Number(form.minOrder) || 0,
    });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            SPECIAL OFFERS &amp; PROMOS
          </h2>
          <p className="admin-section-subtitle">
            Schedule storefront banners, percentage deals, flat discounts &amp; complimentary items
          </p>
        </div>
        <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          New Offer
        </button>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search offers..."
            className="admin-search-input"
          />
        </div>

        <div className="admin-filter-pills">
          {[
            { id: 'all', label: `All (${offers.length})` },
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
          icon={Percent}
          title="No offers found"
          subtitle="Launch an opening special or weekend biryani offer for Pollachi customers."
          action={
            <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
              <Plus size={15} /> Create Offer
            </button>
          }
        />
      ) : (
        <div className="admin-cards-grid">
          {filtered.map((offer) => (
            <article
              key={offer.id}
              className="admin-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                background:
                  'linear-gradient(150deg, rgba(19, 59, 36, 0.72) 0%, rgba(8, 28, 16, 0.96) 100%)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span className="admin-badge admin-badge-gold" style={{ fontSize: '12px' }}>
                  {offer.badgeText}
                </span>
                <StatusBadge active={offer.active} />
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-salmond)',
                    fontSize: '23px',
                    color: '#FFFFFF',
                    lineHeight: 1.15,
                  }}
                >
                  {offer.title}
                </h3>
                <p
                  style={{
                    fontSize: '12.5px',
                    color: 'rgba(242, 226, 196, 0.78)',
                    marginTop: '6px',
                    lineHeight: 1.5,
                  }}
                >
                  {offer.subtitle}
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  background: 'rgba(4, 18, 10, 0.75)',
                  fontSize: '12px',
                }}
              >
                <div>
                  <div style={{ color: 'rgba(242, 226, 196, 0.55)', fontSize: '10.5px' }}>APPLIES TO</div>
                  <div style={{ color: '#FFFFFF', fontWeight: 600, marginTop: '2px' }}>
                    {scopeLabelMap[offer.scope] || offer.scope}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'rgba(242, 226, 196, 0.55)', fontSize: '10.5px' }}>MIN ORDER</div>
                  <div style={{ color: 'var(--color-saffron-gold)', fontWeight: 700, marginTop: '2px' }}>
                    {settings.currencySymbol} {offer.minOrder}
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11.5px',
                    color: 'rgba(242, 226, 196, 0.7)',
                  }}
                >
                  <Calendar size={13} color="var(--color-saffron-gold)" />
                  {offer.startDate} → {offer.endDate}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <ToggleSwitch
                    checked={offer.active}
                    onChange={() => toggleOfferActive(offer.id)}
                    label={`Toggle ${offer.title}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(offer)}
                    aria-label={`Edit ${offer.title}`}
                    className="admin-icon-btn"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(offer)}
                    aria-label={`Delete ${offer.title}`}
                    className="admin-icon-btn is-danger"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        title={editingId ? 'Edit Offer' : 'Create Offer'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="admin-form-grid">
          <div className="admin-form-full">
            <label className="admin-label">Offer Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Pollachi Grand Opening Feast"
              className="admin-input"
            />
          </div>

          <div className="admin-form-full">
            <label className="admin-label">Subtitle / Terms</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
              placeholder="e.g. Flat 15% off on all Wood-Fired Dum Biryanis"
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
              <option value="freebie">Free Dish / Gift</option>
            </select>
          </div>

          <div>
            <label className="admin-label">
              Discount Value ({form.discountType === 'percentage' ? '%' : settings.currencySymbol})
            </label>
            <input
              type="number"
              min="0"
              value={form.discountValue}
              onChange={(e) => setForm((p) => ({ ...p, discountValue: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Applicable Scope</label>
            <select
              value={form.scope}
              onChange={(e) => setForm((p) => ({ ...p, scope: e.target.value }))}
              className="admin-select"
            >
              <option value="all">All Menu</option>
              <option value="combos">Combos Only</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="admin-label">Min Order ({settings.currencySymbol})</label>
            <input
              type="number"
              min="0"
              value={form.minOrder}
              onChange={(e) => setForm((p) => ({ ...p, minOrder: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div className="admin-form-full">
            <label className="admin-label">Badge Label</label>
            <input
              type="text"
              value={form.badgeText}
              onChange={(e) => setForm((p) => ({ ...p, badgeText: e.target.value }))}
              placeholder="e.g. 15% OFF or FREE PHIRNI"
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
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>Offer Active</span>
            <ToggleSwitch
              checked={form.active}
              onChange={() => setForm((p) => ({ ...p, active: !p.active }))}
              label="Offer active"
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
              {editingId ? 'Update Offer' : 'Launch Offer'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Offer"
        message={deleteTarget ? `Delete promotional offer "${deleteTarget.title}"?` : ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteOffer(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default AdminOffers;
