import React, { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Layers } from 'lucide-react';
import { useAdmin } from '../../context/useAdmin';
import {
  AdminModal,
  ToggleSwitch,
  ConfirmDialog,
  ImagePicker,
  StatusBadge,
  EmptyState,
} from '../../components/admin/AdminUI';

const BLANK_CATEGORY = {
  id: '',
  title: '',
  eyebrow: '',
  image: '/biryani-hero.png',
  sortOrder: 1,
  active: true,
};

const AdminCategories = () => {
  const {
    categories,
    dishes,
    saveCategory,
    toggleCategoryActive,
    deleteCategory,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(BLANK_CATEGORY);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const dishCountByCategory = useMemo(() => {
    const map = {};
    dishes.forEach((d) => {
      map[d.categoryId] = (map[d.categoryId] || 0) + 1;
    });
    return map;
  }, [dishes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...categories]
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      .filter((cat) => {
        if (statusFilter === 'active' && !cat.active) return false;
        if (statusFilter === 'paused' && cat.active) return false;
        if (!q) return true;
        return (
          cat.title.toLowerCase().includes(q) ||
          cat.eyebrow.toLowerCase().includes(q) ||
          cat.id.toLowerCase().includes(q)
        );
      });
  }, [categories, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      ...BLANK_CATEGORY,
      sortOrder: categories.length + 1,
    });
  };

  const openEdit = (cat) => {
    setEditing(cat.id);
    setForm({ ...cat });
  };

  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenCreate = () => {
    openCreate();
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    openEdit(cat);
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = form.title.trim();
    if (!cleanTitle) return;
    const slugId =
      editing ||
      form.id.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') ||
      cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    saveCategory({
      ...form,
      id: slugId,
      title: cleanTitle,
      eyebrow: form.eyebrow.trim().toUpperCase(),
      sortOrder: Number(form.sortOrder) || 1,
    });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            MENU CATEGORIES
          </h2>
          <p className="admin-section-subtitle">
            Manage storefront sections, display order &amp; kitchen visibility
          </p>
        </div>
        <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          Add Category
        </button>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories by name or eyebrow..."
            className="admin-search-input"
          />
        </div>

        <div className="admin-filter-pills">
          {[
            { id: 'all', label: `All (${categories.length})` },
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
          icon={Layers}
          title="No categories found"
          subtitle="Try clearing your search filter or add a new menu category for Al-Riz."
          action={
            <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
              <Plus size={15} /> Create Category
            </button>
          }
        />
      ) : (
        <div className="admin-cards-grid">
          {filtered.map((cat) => {
            const dishCount = dishCountByCategory[cat.id] || 0;
            return (
              <article
                key={cat.id}
                className="admin-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <img
                    src={cat.image || '/biryani-hero.png'}
                    alt={cat.title}
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: '14px',
                      objectFit: 'cover',
                      background: 'rgba(19, 59, 36, 0.7)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '10.5px',
                        letterSpacing: '0.14em',
                        color: 'var(--color-saffron-gold)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                      }}
                    >
                      {cat.eyebrow || 'HOUSE SPECIALTY'}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '23px',
                        color: '#FFFFFF',
                        lineHeight: 1.15,
                        marginTop: '3px',
                      }}
                    >
                      {cat.title}
                    </h3>
                    <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)', marginTop: '4px' }}>
                      Order #{cat.sortOrder} • ID: <code>{cat.id}</code>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="admin-badge admin-badge-gold">{dishCount} Dishes</span>
                    <StatusBadge active={cat.active} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ToggleSwitch
                      checked={cat.active}
                      onChange={() => toggleCategoryActive(cat.id)}
                      label={`Toggle ${cat.title}`}
                    />
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(cat)}
                      aria-label={`Edit ${cat.title}`}
                      className="admin-icon-btn"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(cat)}
                      aria-label={`Delete ${cat.title}`}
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

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalOpen}
        title={editing ? 'Edit Category' : 'New Category'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="admin-form-grid">
          <div>
            <label className="admin-label">Category Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Wood-Fired Biryani"
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Display Order</label>
            <input
              type="number"
              min="1"
              value={form.sortOrder}
              onChange={(e) => setForm((p) => ({ ...p, sortOrder: e.target.value }))}
              className="admin-input"
            />
          </div>

          <div className="admin-form-full">
            <label className="admin-label">Eyebrow Tagline</label>
            <input
              type="text"
              value={form.eyebrow}
              onChange={(e) => setForm((p) => ({ ...p, eyebrow: e.target.value }))}
              placeholder="e.g. BATCHES AT 11 AM & 7 PM"
              className="admin-input"
            />
          </div>

          <ImagePicker
            value={form.image}
            onChange={(url) => setForm((p) => ({ ...p, image: url }))}
            label="Category Thumbnail"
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
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                Visible on Menu
              </div>
              <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
                Show this category and its dishes to customers
              </div>
            </div>
            <ToggleSwitch
              checked={form.active}
              onChange={() => setForm((p) => ({ ...p, active: !p.active }))}
              label="Category active"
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
              {editing ? 'Update Category' : 'Save Category'}
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Category"
        message={
          deleteTarget
            ? `Remove "${deleteTarget.title}"? It currently has ${
                dishCountByCategory[deleteTarget.id] || 0
              } dish(es) linked to it.`
            : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCategory(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default AdminCategories;
