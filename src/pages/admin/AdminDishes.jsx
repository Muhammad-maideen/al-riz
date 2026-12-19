import React, { useState, useMemo, useEffect } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  UtensilsCrossed,
  ArrowLeft,
  Upload,
  Check,
  X,
} from 'lucide-react';
import { useAdmin, readAndCompressImageFile, ADMIN_IMAGE_PRESETS } from '../../context/useAdmin';
import { getDishPhoto } from '../../data/menuData';
import {
  ToggleSwitch,
  ConfirmDialog,
  EmptyState,
} from '../../components/admin/AdminUI';

const BLANK_DISH = {
  id: '',
  name: '',
  categoryId: 'biryani',
  price: 180,
  offerPrice: '',
  desc: '',
  image: '/biryani-hero.jpg',
  tag: 'Bestseller',
  available: true,
  featured: false,
};

const AdminDishes = () => {
  const {
    categories,
    dishes,
    settings,
    saveDish,
    toggleDishField,
    deleteDish,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(BLANK_DISH);
  const [offerError, setOfferError] = useState('');
  const [hasCustomImage, setHasCustomImage] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (!editorOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEditorOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [editorOpen]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (categoryFilter !== 'all' && dish.categoryId !== categoryFilter) return false;
      if (availabilityFilter === 'available' && !dish.available) return false;
      if (availabilityFilter === 'out' && dish.available) return false;
      if (!q) return true;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.desc.toLowerCase().includes(q) ||
        (dish.tag || '').toLowerCase().includes(q)
      );
    });
  }, [dishes, search, categoryFilter, availabilityFilter]);

  const handleOpenCreate = () => {
    const defaultCategoryId = categories[0]?.id || 'biryani';
    setEditingId(null);
    setOfferError('');
    setHasCustomImage(false);
    setForm({
      ...BLANK_DISH,
      categoryId: defaultCategoryId,
      image: getDishPhoto('', defaultCategoryId, ''),
    });
    setEditorOpen(true);
  };

  const handleOpenEdit = (dish) => {
    setEditingId(dish.id);
    setOfferError('');
    setHasCustomImage(true);
    setForm({
      ...BLANK_DISH,
      ...dish,
      offerPrice:
        dish.offerPrice !== null && dish.offerPrice !== undefined && Number(dish.offerPrice) > 0
          ? dish.offerPrice
          : '',
    });
    setEditorOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readAndCompressImageFile(file, (compressedUrl) => {
      setHasCustomImage(true);
      setForm((p) => ({ ...p, image: compressedUrl }));
    });
    e.target.value = '';
  };

  const numericPrice = Math.max(1, Number(form.price) || 0);
  const parsedOffer =
    form.offerPrice === '' || form.offerPrice === null || form.offerPrice === undefined
      ? null
      : Number(form.offerPrice);
  const hasValidOffer =
    parsedOffer !== null && Number.isFinite(parsedOffer) && parsedOffer > 0 && parsedOffer < numericPrice;
  const discountPercent = hasValidOffer
    ? Math.round(((numericPrice - parsedOffer) / numericPrice) * 100)
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    if (!cleanName) return;

    if (parsedOffer !== null && (!Number.isFinite(parsedOffer) || parsedOffer <= 0 || parsedOffer >= numericPrice)) {
      setOfferError(`Offer price must be between ${settings.currencySymbol}1 and ${settings.currencySymbol}${numericPrice - 1}.`);
      return;
    }

    const id =
      editingId ||
      `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    saveDish({
      ...form,
      id,
      name: cleanName,
      desc: form.desc.trim(),
      price: numericPrice,
      offerPrice: hasValidOffer ? parsedOffer : null,
    });
    setEditorOpen(false);
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            DISH CATALOG
          </h2>
          <p className="admin-section-subtitle">
            Manage all {dishes.length} dishes — pricing, descriptions, stock status &amp; featured picks
          </p>
        </div>
        <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
          <Plus size={16} />
          Add Dish
        </button>
      </div>

      {/* Filters */}
      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={16} className="admin-search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search biriyani, parotta, 65, dosa, appam..."
            className="admin-search-input"
          />
        </div>

        <div className="admin-filter-pills">
          {[
            { id: 'all', label: 'All Stock' },
            { id: 'available', label: 'In Stock' },
            { id: 'out', label: 'Sold Out' },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setAvailabilityFilter(pill.id)}
              className={`admin-filter-pill${availabilityFilter === pill.id ? ' is-active' : ''}`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="admin-filter-pills" style={{ marginBottom: '18px' }}>
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          className={`admin-filter-pill${categoryFilter === 'all' ? ' is-active' : ''}`}
        >
          All Categories ({dishes.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategoryFilter(cat.id)}
            className={`admin-filter-pill${categoryFilter === cat.id ? ' is-active' : ''}`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={UtensilsCrossed}
          title="No dishes match your filter"
          subtitle="Adjust the category or search query, or add a new dish to the menu."
          action={
            <button type="button" onClick={handleOpenCreate} className="admin-btn admin-btn-primary">
              <Plus size={15} /> Add New Dish
            </button>
          }
        />
      ) : (
        <div className="admin-card" style={{ padding: '6px 0' }}>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>In Stock</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((dish) => (
                  <tr key={dish.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img
                          src={dish.image}
                          alt=""
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '10px',
                            objectFit: 'cover',
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: '#FFFFFF', fontSize: '13.5px' }}>
                            {dish.name}
                          </div>
                          <div
                            style={{
                              fontSize: '11.5px',
                              color: 'rgba(242, 226, 196, 0.65)',
                              maxWidth: '380px',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {dish.desc}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <ToggleSwitch
                        checked={dish.available}
                        onChange={() => toggleDishField(dish.id, 'available')}
                        label={`Toggle stock for ${dish.name}`}
                      />
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(dish)}
                          aria-label={`Edit ${dish.name}`}
                          className="admin-icon-btn"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(dish)}
                          aria-label={`Delete ${dish.name}`}
                          className="admin-icon-btn is-danger"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full-Screen Dish Editor */}
      {editorOpen && (
        <div
          className="admin-fullscreen-screen"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit Dish' : 'Add New Dish'}
        >
          <header className="admin-fullscreen-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Back to dish catalog"
                className="admin-btn admin-btn-ghost"
                style={{ padding: '8px 12px' }}
              >
                <ArrowLeft size={16} />
                Back
              </button>
              <div style={{ minWidth: 0 }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-salmond)',
                    fontSize: 'clamp(20px, 2.4vw, 26px)',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    letterSpacing: '0.04em',
                    lineHeight: 1.05,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {editingId ? 'Edit Dish' : 'Add New Dish'}
                </h2>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'rgba(242, 226, 196, 0.65)',
                    marginTop: '2px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {form.name.trim() || 'Configure dish name, photo, price, offer price & description'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="admin-btn admin-btn-ghost"
              >
                <X size={15} />
                Cancel
              </button>
              <button
                type="submit"
                form="admin-dish-editor-form"
                className="admin-btn admin-btn-primary"
              >
                <Check size={16} />
                {editingId ? 'Update Dish' : 'Save Dish'}
              </button>
            </div>
          </header>

          <div className="admin-fullscreen-body">
            <div className="admin-fullscreen-grid">
              {/* Left: Dish Image & Live Preview */}
              <div className="admin-dish-preview-card">
                <div className="admin-dish-preview-img-wrap">
                  <img
                    src={form.image || getDishPhoto('', form.categoryId, form.name)}
                    alt={form.name || 'Dish preview'}
                  />
                  {hasValidOffer && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        padding: '5px 11px',
                        borderRadius: '9999px',
                        background: 'var(--color-saffron-gold)',
                        color: 'var(--color-charred-clove)',
                        fontSize: '11.5px',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {discountPercent}% OFF
                    </span>
                  )}
                  {form.tag && (
                    <span
                      className="admin-badge admin-badge-blue"
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'rgba(6, 22, 12, 0.85)',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      {form.tag}
                    </span>
                  )}
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-salmond)',
                      fontSize: '24px',
                      color: '#FFFFFF',
                      lineHeight: 1.15,
                    }}
                  >
                    {form.name.trim() || 'Untitled Dish'}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '10px',
                      marginTop: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-salmond)',
                        fontSize: '26px',
                        fontWeight: 700,
                        color: 'var(--color-saffron-gold)',
                      }}
                    >
                      {settings.currencySymbol} {hasValidOffer ? parsedOffer : numericPrice}
                    </span>
                    {hasValidOffer && (
                      <span
                        style={{
                          fontSize: '15px',
                          color: 'rgba(242, 226, 196, 0.5)',
                          textDecoration: 'line-through',
                        }}
                      >
                        {settings.currencySymbol} {numericPrice}
                      </span>
                    )}
                  </div>

                  <p
                    style={{
                      fontSize: '12.5px',
                      color: 'rgba(242, 226, 196, 0.72)',
                      lineHeight: 1.55,
                      marginTop: '8px',
                    }}
                  >
                    {form.desc.trim() || 'Add a short tasting note, key spices & sides included.'}
                  </p>
                </div>

                <div>
                  <label className="admin-label">Dish Image URL or Upload</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHasCustomImage(Boolean(val.trim()));
                        setForm((p) => ({ ...p, image: val }));
                      }}
                      placeholder="/biryani-hero.jpg or https://..."
                      className="admin-input"
                    />
                    <label className="admin-upload-btn" title="Upload image from device">
                      <Upload size={14} />
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                  <div className="admin-preset-grid" style={{ marginTop: '10px' }}>
                    {ADMIN_IMAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        title={preset.label}
                        onClick={() => {
                          setHasCustomImage(true);
                          setForm((p) => ({ ...p, image: preset.url }));
                        }}
                        className={`admin-preset-thumb${form.image === preset.url ? ' is-selected' : ''}`}
                      >
                        <img src={preset.url} alt={preset.label} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Full Dish Form */}
              <div className="admin-dish-form-panel">
                <form
                  id="admin-dish-editor-form"
                  onSubmit={handleSubmit}
                  className="admin-form-grid"
                >
                  <div className="admin-form-full">
                    <label className="admin-label">Dish Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        const nextName = e.target.value;
                        setForm((p) => ({
                          ...p,
                          name: nextName,
                          image:
                            !editingId && !hasCustomImage
                              ? getDishPhoto('', p.categoryId, nextName)
                              : p.image,
                        }));
                      }}
                      placeholder="e.g. Chicken Dum Biryani"
                      className="admin-input"
                      style={{ fontSize: '15px', padding: '12px 14px' }}
                    />
                  </div>

                  <div>
                    <label className="admin-label">Price ({settings.currencySymbol}) *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={form.price}
                      onChange={(e) => {
                        setOfferError('');
                        setForm((p) => ({ ...p, price: e.target.value }));
                      }}
                      className="admin-input"
                    />
                  </div>

                  <div>
                    <label className="admin-label">
                      Offer Price ({settings.currencySymbol})
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.offerPrice}
                      onChange={(e) => {
                        setOfferError('');
                        setForm((p) => ({ ...p, offerPrice: e.target.value }));
                      }}
                      placeholder="Optional discounted price"
                      className="admin-input"
                    />
                    {offerError ? (
                      <div style={{ fontSize: '11.5px', color: '#fca5a5', marginTop: '6px' }}>
                        {offerError}
                      </div>
                    ) : hasValidOffer ? (
                      <div style={{ fontSize: '11.5px', color: '#86efac', marginTop: '6px' }}>
                        Customer saves {settings.currencySymbol}{numericPrice - parsedOffer} ({discountPercent}% off)
                      </div>
                    ) : (
                      <div style={{ fontSize: '11.5px', color: 'rgba(242, 226, 196, 0.52)', marginTop: '6px' }}>
                        Leave blank to sell at regular price ({settings.currencySymbol}{numericPrice})
                      </div>
                    )}
                  </div>

                  <div className="admin-form-full">
                    <label className="admin-label">Description</label>
                    <textarea
                      value={form.desc}
                      onChange={(e) => setForm((p) => ({ ...p, desc: e.target.value }))}
                      placeholder="Short tasting note, portion info & sides included..."
                      className="admin-textarea"
                      style={{ minHeight: '130px', lineHeight: 1.55 }}
                    />
                  </div>

                  <div>
                    <label className="admin-label">Category *</label>
                    <select
                      value={form.categoryId}
                      onChange={(e) => {
                        const nextCategoryId = e.target.value;
                        setForm((p) => ({
                          ...p,
                          categoryId: nextCategoryId,
                          image:
                            !editingId && !hasCustomImage
                              ? getDishPhoto('', nextCategoryId, p.name)
                              : p.image,
                        }));
                      }}
                      className="admin-select"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="admin-label">Badge / Tag</label>
                    <select
                      value={form.tag}
                      onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
                      className="admin-select"
                    >
                      <option value="">None</option>
                      <option value="Bestseller">Bestseller</option>
                      <option value="Chef Special">Chef Special</option>
                      <option value="Pollachi Spicy">Pollachi Spicy</option>
                      <option value="New Launch">New Launch</option>
                    </select>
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
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                      In Stock
                    </span>
                    <ToggleSwitch
                      checked={form.available}
                      onChange={() => setForm((p) => ({ ...p, available: !p.available }))}
                      label="Dish available"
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
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                      Featured Pick
                    </span>
                    <ToggleSwitch
                      checked={form.featured}
                      onChange={() => setForm((p) => ({ ...p, featured: !p.featured }))}
                      label="Featured dish"
                    />
                  </div>

                  <div
                    className="admin-form-full"
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      gap: '10px',
                      marginTop: '10px',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(242, 168, 29, 0.14)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setEditorOpen(false)}
                      className="admin-btn admin-btn-ghost"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="admin-btn admin-btn-primary">
                      {editingId ? 'Update Dish' : 'Save Dish'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Dish"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.name}" from the menu?`
            : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteDish(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

export default AdminDishes;
