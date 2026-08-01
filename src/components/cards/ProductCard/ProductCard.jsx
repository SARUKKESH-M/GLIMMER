import React, { useState } from 'react';
import styles from './ProductCard.module.css';
import { Heart, BookOpen } from 'lucide-react';
import { Badge } from '../../common/Badge/Badge';
import { PriceLabel } from '../../common/PriceLabel/PriceLabel';
import { Button } from '../../common/Button/Button';
import { SmartImage } from '../../common/SmartImage/SmartImage';
import { useUser } from '../../../context/UserContext';
import { StoryDocumentaryModal } from '../../feedback/StoryDocumentaryModal/StoryDocumentaryModal';

export const ProductCard = ({ product }) => {
  const { toggleWishlist, isWishlisted } = useUser();
  const wishlisted = isWishlisted(product.id);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);

  return (
    <>
      <div className={styles.card}>
        <div className={styles.imageWrapper} onClick={() => setIsStoryModalOpen(true)} style={{ cursor: 'pointer' }}>
          <SmartImage src={product.image} alt={product.title} className={styles.image} />
          <button
            className={`${styles.wishlistBtn} ${wishlisted ? styles.activeWishlist : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              toggleWishlist(product);
            }}
            aria-label="Toggle Wishlist"
          >
            <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          {product.giCertified && (
            <div className={styles.badgeTag}>
              <Badge variant="gold">GI Tagged</Badge>
            </div>
          )}
        </div>

        <div className={styles.content}>
          <span className={styles.artisanMeta}>
            By Master {product.artisanName} • {product.district}
          </span>
          <h3 className={styles.title} onClick={() => setIsStoryModalOpen(true)} style={{ cursor: 'pointer' }}>
            {product.title}
          </h3>
          <div className={styles.footer}>
            <PriceLabel amount={product.price} size="md" />
            <Button
              variant="outline"
              size="sm"
              leftIcon={<BookOpen size={14} />}
              onClick={() => setIsStoryModalOpen(true)}
            >
              Read Story First
            </Button>
          </div>
        </div>
      </div>

      {/* Flagship Vision 2.0 Documentary Story Modal */}
      <StoryDocumentaryModal
        product={product}
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
      />
    </>
  );
};
