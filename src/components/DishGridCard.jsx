import React from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '../context/useAdmin';
import { useOrder } from '../context/useOrder';
import { getEffectiveDishPrice, hasDishOffer } from '../data/menuData';
import DishActionButtons from './DishActionButtons';

const DishGridCard = ({
  item,
  categoryId,
  categoryTitle,
  categoryImage,
  photo,
  animateProps,
}) => {
  const { itemCountById } = useOrder();
  const { resolveDishPhoto } = useAdmin();
  const countInCart = itemCountById[item.id] || 0;
  const dishPhoto = photo || item.image || resolveDishPhoto(item.id, categoryId);
  const effectivePrice = getEffectiveDishPrice(item);
  const isOffer = hasDishOffer(item);

  const cardBody = (
    <>
      <div className="mobile-app-product-img-wrap" style={{ position: 'relative' }}>
        <img src={dishPhoto} alt={item.name} draggable={false} />
        {countInCart > 0 && (
          <span
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              backgroundColor: 'var(--color-saffron-gold)',
              color: 'var(--color-charred-clove)',
              fontSize: '11px',
              fontWeight: '700',
              padding: '2px 7px',
              borderRadius: '9999px',
            }}
          >
            ×{countInCart}
          </span>
        )}
      </div>

      <div className="mobile-app-product-body">
        <h3 className="mobile-app-product-title">{item.name}</h3>
        <div className="mobile-app-product-price" style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span>₹ {effectivePrice}</span>
          {isOffer && (
            <span
              style={{
                fontSize: '0.78em',
                color: 'rgba(242, 226, 196, 0.5)',
                textDecoration: 'line-through',
                fontWeight: 500,
              }}
            >
              ₹ {item.price}
            </span>
          )}
        </div>
      </div>

      <DishActionButtons
        item={item}
        categoryId={categoryId}
        categoryTitle={categoryTitle}
        categoryImage={categoryImage}
      />
    </>
  );

  if (animateProps) {
    return (
      <motion.article {...animateProps} className="mobile-app-product-card">
        {cardBody}
      </motion.article>
    );
  }

  return <article className="mobile-app-product-card">{cardBody}</article>;
};

export default DishGridCard;
