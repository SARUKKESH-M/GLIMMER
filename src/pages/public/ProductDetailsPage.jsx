import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, ARTISANS } from '../../data/mockData';
import { Badge } from '../../components/common/Badge/Badge';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { Button } from '../../components/common/Button/Button';
import { Avatar } from '../../components/common/Avatar/Avatar';
import { SmartImage } from '../../components/common/SmartImage/SmartImage';
import { ProductGrid } from '../../components/sections/ProductGrid/ProductGrid';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { ROUTES } from '../../config/constants';
import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import { useNotification } from '../../context/NotificationContext';
import { Heart, ShoppingBag, Share2, ShieldCheck, Clock, Award, Star, ArrowRight } from 'lucide-react';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const artisan = ARTISANS.find((a) => a.id === product.artisanId) || ARTISANS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const gallery = product.gallery || [product.image];

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useUser();
  const { addNotification } = useNotification();

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    addNotification(`Added "${product.title}" to your patronage cart.`, 'success');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addNotification('Heirloom craft link copied to clipboard.', 'info');
    }
  };

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        {/* Main Product Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-8)', marginBottom: 'var(--space-16)' }}>
          
          {/* Gallery View */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-border-gold)',
              backgroundColor: 'var(--color-surface)',
              aspectRatio: '4 / 3',
            }}>
              <SmartImage
                src={gallery[activeImageIndex] || product.image}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {gallery.length > 1 && (
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: idx === activeImageIndex ? '2px solid var(--color-gold)' : '1px solid var(--color-border)',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    <SmartImage src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              {product.giCertified && <Badge variant="gold">GI Tag Verified</Badge>}
              <Badge variant="primary">{product.disciplineLabel}</Badge>
            </div>

            <h1 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: 'var(--color-primary-dark)', lineHeight: '1.2' }}>
              {product.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <PriceLabel amount={product.price} size="lg" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-gold-dark)', fontSize: 'var(--font-sm)' }}>
                <Star size={16} fill="currentColor" /> {product.rating} ({product.reviewsCount} Patron Reviews)
              </div>
            </div>

            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: 'var(--font-sm)' }}>
              {product.shortDescription}
            </p>

            {/* Spec Sheet */}
            <div style={{
              backgroundColor: 'var(--color-bg-warm)',
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-3)',
              fontSize: 'var(--font-xs)',
            }}>
              <div><strong>Dimensions:</strong> {product.dimensions}</div>
              <div><strong>Crafting Time:</strong> {product.craftTime}</div>
              <div style={{ gridColumn: '1 / -1' }}><strong>Materials:</strong> {product.materials}</div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                leftIcon={<ShoppingBag size={20} />}
                onClick={handleAddToCart}
              >
                Add to Patronage Collection
              </Button>
              <Button
                variant={wishlisted ? 'secondary' : 'outline'}
                size="lg"
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
              >
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
              </Button>
              <Button variant="outline" size="lg" onClick={handleShare} aria-label="Share">
                <Share2 size={20} />
              </Button>
            </div>

            {/* Provenance Card */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: 'var(--space-3) var(--space-4)',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-gold)',
            }}>
              <ShieldCheck size={24} style={{ color: 'var(--color-gold-dark)' }} />
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-primary-dark)' }}>
                Includes physical Certificate of Provenance signed by Sthapathi Master {artisan.name}.
              </span>
            </div>
          </div>
        </div>

        {/* Story & Step-by-Step Craft Process */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          marginBottom: 'var(--space-16)',
        }}>
          <Badge variant="gold" style={{ marginBottom: '1rem' }}>Heritage Process</Badge>
          <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
            {product.storyHeadline}
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7', marginBottom: 'var(--space-8)' }}>
            {product.storyNarrative}
          </p>

          <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: 'var(--color-primary-dark)', marginBottom: 'var(--space-4)' }}>
            Step-by-Step Handcrafting Process
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
            {product.craftSteps?.map((step) => (
              <div key={step.step} style={{
                backgroundColor: 'var(--color-bg-warm)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
              }}>
                <span style={{
                  fontSize: 'var(--font-xs)',
                  fontWeight: 'bold',
                  color: 'var(--color-gold-dark)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '0.25rem',
                }}>
                  Step 0{step.step}
                </span>
                <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-sm)', marginBottom: '0.375rem' }}>
                  {step.title}
                </strong>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Meet the Artisan Card */}
        <div style={{
          backgroundColor: 'var(--color-bg-warm)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border-gold)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-16)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <Avatar src={artisan.avatar} name={artisan.name} size="lg" />
            <div>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-gold-dark)', fontWeight: 'bold' }}>
                Master Artisan
              </span>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                {artisan.name}
              </h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                {artisan.title} • {artisan.district}
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="md"
            to={ROUTES.ARTISAN_PROFILE.replace(':id', artisan.id)}
            rightIcon={<ArrowRight size={16} />}
          >
            View Artisan Profile & Living Heritage
          </Button>
        </div>

        {/* Similar Masterworks */}
        <SectionHeader
          subtitle="Heritage Archives"
          title="Similar Masterworks"
          description="Explore related GI-certified creations from master craftsmen in Tamil Nadu."
        />
        <ProductGrid products={relatedProducts} />
      </div>
    </div>
  );
};
