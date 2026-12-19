import React from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { useAdmin } from '../context/useAdmin';
import { useOrder } from '../context/useOrder';

const DishActionButtons = ({
  item,
  categoryId,
  categoryTitle,
  categoryImage,
  variant = 'card',
  compact = false,
}) => {
  const { handleQuickAdd, setCustomizingTarget } = useOrder();
  const { resolveCategoryMeta } = useAdmin();
  const categoryMeta = resolveCategoryMeta(categoryId);
  const resolvedTitle = categoryTitle || categoryMeta.title;
  const resolvedImage = categoryImage || categoryMeta.image;

  const openCustomize = () =>
    setCustomizingTarget({
      item,
      categoryId,
      categoryTitle: resolvedTitle,
      categoryImage: resolvedImage,
    });

  if (variant === 'platter') {
    return (
      <div className="platter-actions">
        <button
          type="button"
          onClick={() => handleQuickAdd(item, categoryId)}
          className="platter-add-btn"
        >
          <Plus size={compact ? 11 : 13} strokeWidth={2.5} />
          Add
        </button>
        <button
          type="button"
          aria-label={`Customize ${item.name}`}
          onClick={openCustomize}
          className="platter-customize-btn"
        >
          <SlidersHorizontal size={compact ? 10 : 12} />
          Customize
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: '6px', marginTop: 'auto', width: '100%' }}>
      <button
        type="button"
        onClick={() => handleQuickAdd(item, categoryId)}
        className="mobile-app-product-btn"
        style={{ flex: 1, padding: '8px 6px', fontSize: '10.5px', minWidth: 0 }}
      >
        <Plus size={12} strokeWidth={2.5} />
        Add
      </button>
      <button
        type="button"
        aria-label={`Customize ${item.name}`}
        onClick={openCustomize}
        style={{
          border: 'none',
          borderRadius: '9999px',
          padding: '8px 9px',
          backgroundColor: 'rgba(242, 168, 29, 0.14)',
          color: 'var(--color-saffron-gold)',
          fontSize: '10.5px',
          fontWeight: '700',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        <SlidersHorizontal size={11} />
        Customize
      </button>
    </div>
  );
};

export default DishActionButtons;
