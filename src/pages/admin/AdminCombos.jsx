import React, { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Boxes, Check } from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import {
  AdminModal,
  ToggleSwitch,
  ConfirmDialog,
  ImagePicker,
  StatusBadge,
  EmptyState,
} from '../../components/admin/AdminUI';

const BLANK_COMBO = {
  id: '',
  name: '',
  desc: '',
  dishIds: [],
  originalPrice: 0,
  comboPrice: 199,
  image: '/royal-biryani.jpg',
  badge: 'Feast Combo',
  active: true,
};

const AdminCombos = () => {
  const {
    combos,
    dishes,
    settings,
    saveCombo,
    toggleComboActive,
    deleteCombo,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_COMBO);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const dishMap = useMemo(() => {
    const map = {};
    dishes.forEach((d) => {
      map[d.id] = d;
    });
    return map;
  }, [dishes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return combos.filter((combo) => {
      if (statusFilter === 'active' && !combo.active) return false;
      if (statusFilter === 'paused' && combo.active) return false;
      if (!q) return true;
      return (
        combo.name.toLowerCase().includes(q) ||
        combo.desc.toLowerCase().includes(q) ||
        (combo.badge || '').toLowerCase().includes(q)
      );
    });
  }, [combos, search, statusFilter]);

  const computeDishesSum = (dishIds) =>
    dishIds.reduce((sum, id) => sum + (dishMap[id]?.price || 0), 0);

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm(BLANK_COMBO);
    setModalOpen(true);
  };

  const handleOpenEdit = (combo) => {
    setEditingId(combo.id);
    setForm({ ...combo, dishIds: combo.dishIds || [] });
    setModalOpen(true);
  };

  const toggleDishInCombo = (dishId) => {
    setForm((prev) => {
      const exists = prev.dishIds.includes(dishId);
      const nextIds = exists
        ? prev.dishIds.filter((id) => id !== dishId)
        : [...prev.dishIds, dishId];
      const nextOriginal = computeDishesSum(nextIds);
      return {
        ...prev,
        dishIds: nextIds,
        originalPrice: nextOriginal,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    if (!cleanName) return;
    const id =
      editingId ||
      `combo-${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    const computedOriginal =
      form.originalPrice > 0 ? Number(form.originalPrice) : computeDishesSum(form.dishIds);

    saveCombo({
      ...form,
      id,
      name: cleanName,
      desc: form.desc.trim(),
      originalPrice: computedOriginal || Number(form.comboPrice),
      comboPrice: Math.max(1, Number(form.comboPrice) || 0),
    });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            FEAST COMBOS
          </h2>
          <p className="admin-section-subtitle">
            Bundle biryani, parotta, chicken 65 &amp; clay-pot phirni into high-value meal deals
          </p>
        </div>
        <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          Create Combo
        </button>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search combos..."
            className="admin-search-input"
          />
        </div>

        <div className="admin-filter-pills">
          {[
            { id: 'all', label: `All (${combos.length})` },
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
          icon={Boxes}
          title="No combos found"
          subtitle="Create an Al-Riz combo meal pairing popular dishes at a special bundle price."
          action={
            <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
              <Plus size={15} /> Create Combo
            </button>
          }
        />
      ) : (
        <div className="admin-cards-grid">
          {filtered.map((combo) => {
            const savings = Math.max(0, (combo.originalPrice || 0) - (combo.comboPrice || 0));
            return (
              <article
                key={combo.id}
                className="admin-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <img
                    src={combo.image || '/royal-biryani.jpg'}
                    alt={combo.name}
                    style={{
                      width: '74px',
                      height: '74px',
                      borderRadius: '14px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      {combo.badge && <span className="admin-badge admin-badge-gold">{combo.badge}</span>}
                      {savings > 0 && (
                        <span className="admin-badge admin-badge-green">
                          Save {settings.currencySymbol}{savings}
                        </span>
                      )}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '22px',
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                        marginTop: '6px',
                      }}
                    >
                      {combo.name}
                    </h3>
                    <p style={{ fontSize: '12px', color: 'rgba(242, 226, 196, 0.72)', marginTop: '4px', lineHeight: 1.45 }}>
                      {combo.desc}
                    </p>
                  </div>
                </div>

                {/* Included Dishes */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {(combo.dishIds || []).map((id) => (
                    <span
                      key={id}
                      style={{
                        fontSize: '11px',
                        padding: '3px 9px',
                        borderRadius: '9999px',
                        background: 'rgba(19, 59, 36, 0.68)',
                        color: 'var(--color-muted-cream)',
                      }}
                    >
                      {dishMap[id]?.name || id}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '25px',
                        fontWeight: 700,
                        color: 'var(--color-saffron-gold)',
                      }}
                    >
                      {settings.currencySymbol} {combo.comboPrice}
                    </span>
                    {combo.originalPrice > combo.comboPrice && (
                      <span
                        style={{
                          fontSize: '12.5px',
                          color: 'rgba(242, 226, 196, 0.5)',
                          textDecoration: 'line-through',
                        }}
                      >
                        {settings.currencySymbol} {combo.originalPrice}
                      </span>
                    )}
                    <StatusBadge active={combo.active} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <ToggleSwitch
                      checked={combo.active}
                      onChange={() => toggleComboActive(combo.id)}
                      label={`Toggle ${combo.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(combo)}
                      aria-label={`Edit ${combo.name}`}
                      className="admin-icon-btn"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(combo)}
                      aria-label={`Delete ${combo.name}`}
                      className="admin-icon-btn is-danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Combo Modal */}
      <AdminModal
        open={modalOpen}
        title={editingId ? 'Edit Combo' : 'Create Combo'}
        onClose={() => setModalOpen(false)}
        maxWidth={680}
      >
        <form onSubmit={handleSubmit} className="admin-form-grid">
          <div>
            <label className="admin-label">Combo Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Chicken Biryani + 65 + Phirni"
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Highlight Badge</label>
            <input
              type="text"
              value={form.badge}
              onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))}
              placeholder="e.g. Opening Special"
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Original Total ({settings.currencySymbol})</label>
            <input
              type="number"
              min="0"
              value={form.originalPrice}
              onChange={(e) => setForm((p) => ({ ...p, originalPrice: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Combo Selling Price ({settings.currencySymbol}) *</label>
            <input
              required
              type="number"
              min="1"
              value={form.comboPrice}
              onChange={(e) => setForm((p) => ({ ...p, comboPrice: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div className="admin-form-full">
            <label className="admin-label">Description</label>
            <textarea
              value={form.desc}
              onChange={(e) => setForm((p) => ({ ...p, desc: e.target.value }))}
              placeholder="Describe what is bundled inside this combo..."
              className="admin-textarea"
            />
          </div>

          <div className="admin-form-full">
            <label className="admin-label">
              Select Included Dishes ({form.dishIds.length} selected)
            </label>
            <div
              style={{
                maxHeight: '165px',
                overflowY: 'auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                gap: '8px',
                padding: '10px',
                borderRadius: '12px',
                background: 'rgba(4, 18, 10, 0.85)',
              }}
            >
              {dishes.map((d) => {
                const selected = form.dishIds.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDishInCombo(d.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      padding: '7px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: selected
                        ? 'rgba(242, 168, 29, 0.2)'
                        : 'rgba(255, 255, 255, 0.04)',
                      boxShadow: selected ? '0 0 0 1.5px var(--color-saffron-gold)' : 'none',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {d.name} ({settings.currencySymbol}{d.price})
                    </span>
                    {selected && <Check size={14} color="var(--color-saffron-gold)" style={{ flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>
          </div>

          <ImagePicker
            value={form.image}
            onChange={(url) => setForm((p) => ({ ...p, image: url }))}
            label="Combo Cover Photo"
          />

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
              Combo Active
            </span>
            <ToggleSwitch
              checked={form.active}
              onChange={() => setForm((p) => ({ ...p, active: !p.active }))}
              label="Combo active"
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
              {editingId ? 'Update Combo' : 'Save Combo'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Combo"
        message={
          deleteTarget ? `Remove "${deleteTarget.name}" from combo deals?` : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCombo(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default AdminCombos;
