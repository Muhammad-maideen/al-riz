import React, { useEffect } from 'react';
import { X, AlertTriangle, Upload } from 'lucide-react';
import { ADMIN_IMAGE_PRESETS, readAndCompressImageFile } from '../../context/useAdmin';

export const AdminModal = ({ open, title, onClose, children, maxWidth = 620 }) => {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="admin-modal-card"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admin-modal-header">
          <h2 className="admin-modal-title">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="admin-icon-btn"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const ToggleSwitch = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`admin-switch${checked ? ' is-on' : ''}`}
  >
    <span className="admin-switch-thumb" />
  </button>
);

export const ConfirmDialog = ({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel }) => (
  <AdminModal open={open} title={title} onClose={onCancel} maxWidth={440}>
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '20px' }}>
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: 'rgba(191, 40, 6, 0.24)',
          color: '#fca5a5',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <AlertTriangle size={20} />
      </div>
      <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--color-muted-cream)' }}>
        {message}
      </p>
    </div>
    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
      <button type="button" onClick={onCancel} className="admin-btn admin-btn-ghost">
        Cancel
      </button>
      <button type="button" onClick={onConfirm} className="admin-btn admin-btn-danger">
        {confirmLabel}
      </button>
    </div>
  </AdminModal>
);

export const ImagePicker = ({ value, onChange, label = 'Dish / Cover Image' }) => (
  <div className="admin-form-full">
    <label className="admin-label">{label}</label>
    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <img
        src={value || '/biryani-hero.jpg'}
        alt="Preview"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '10px',
          objectFit: 'cover',
          background: '#04120A',
          flexShrink: 0,
        }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/biryani-hero.jpg or https://..."
        className="admin-input"
      />
      <label className="admin-upload-btn" title="Upload image from device">
        <Upload size={14} />
        Upload
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) readAndCompressImageFile(file, onChange);
            e.target.value = '';
          }}
          style={{ display: 'none' }}
        />
      </label>
    </div>
    <div className="admin-preset-grid">
      {ADMIN_IMAGE_PRESETS.map((preset) => (
        <button
          key={preset.url}
          type="button"
          title={preset.label}
          onClick={() => onChange(preset.url)}
          className={`admin-preset-thumb${value === preset.url ? ' is-selected' : ''}`}
        >
          <img src={preset.url} alt={preset.label} />
        </button>
      ))}
    </div>
  </div>
);

export const StatusBadge = ({ active, trueLabel = 'Active', falseLabel = 'Paused' }) => (
  <span className={`admin-badge ${active ? 'admin-badge-green' : 'admin-badge-red'}`}>
    {active ? trueLabel : falseLabel}
  </span>
);

export const EmptyState = ({ icon: Icon, title, subtitle, action }) => (
  <div
    className="admin-card"
    style={{
      textAlign: 'center',
      padding: '44px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
    }}
  >
    {Icon && (
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: 'rgba(242, 168, 29, 0.14)',
          color: 'var(--color-saffron-gold)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '4px',
        }}
      >
        <Icon size={24} />
      </div>
    )}
    <h3 style={{ fontFamily: 'var(--font-salmond)', fontSize: '22px', color: '#FFFFFF' }}>
      {title}
    </h3>
    <p style={{ fontSize: '13px', color: 'rgba(242, 226, 196, 0.72)', maxWidth: '380px' }}>
      {subtitle}
    </p>
    {action && <div style={{ marginTop: '8px' }}>{action}</div>}
  </div>
);
