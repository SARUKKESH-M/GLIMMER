import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { EmptyState } from '../../components/feedback/EmptyState/EmptyState';
import { ROUTES, HERITAGE_PACKAGING_COST } from '../../config/constants';
import { HERITAGE_ASSETS } from '../../utils/imageHelpers';
import { Trash2, ShieldCheck, HeartHandshake, Sparkles, ArrowRight, Minus, Plus } from 'lucide-react';

export const CartPage = () => {
  const {
    cartItems,
    includeHeritagePackaging,
    setIncludeHeritagePackaging,
    updateQuantity,
    removeFromCart,
    subtotal,
    packagingCost,
    totalAmount,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
        <div className="container">
          <EmptyState
            title="Your Patronage Collection is Empty"
            description="You have not selected any masterworks yet. Explore our curated GI-certified crafts."
            actionLabel="Explore Marketplace Collection"
            onAction={() => (window.location.href = ROUTES.MARKETPLACE)}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        <SectionHeader
          subtitle="Your Patronage Collection"
          title="Review Selected Masterworks"
          description="Every acquisition directly supports master artisan families across Tamil Nadu."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-8)' }}>
          {/* Cart Items List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--color-border)',
                  padding: 'var(--space-4)',
                  display: 'flex',
                  gap: 'var(--space-4)',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    {item.giCertified && <Badge variant="gold">GI Tag</Badge>}
                    <span style={{ fontSize: 'var(--font-2xs)', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                      {item.district}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-base)', color: 'var(--color-primary-dark)' }}>
                    {item.title}
                  </h3>
                  <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                    Master Artisan: {item.artisanName}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <PriceLabel amount={item.price * item.quantity} size="md" />
                    {/* Quantity Selector */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--color-bg-warm)', padding: '2px 8px', borderRadius: 'var(--radius-md)' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px' }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: 'var(--font-xs)', fontWeight: 'bold' }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px' }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{ border: 'none', background: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '0.5rem' }}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            {/* Heritage Kolam Packaging Option */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-warm)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-gold)',
                padding: 'var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4)',
              }}
            >
              <img
                src={HERITAGE_ASSETS.KOLAM_WRAPPING || 'https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=200&q=80'}
                alt="Kolam Heritage Packaging"
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
              />
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-sm)' }}>
                  Add Traditional Kolam Heritage Wrapping (+₹500)
                </strong>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)' }}>
                  Hand-wrapped in unbleached parchment paper, sealed with a stamped clay seal and handmade Kolam gift card.
                </p>
              </div>
              <input
                type="checkbox"
                checked={includeHeritagePackaging}
                onChange={(e) => setIncludeHeritagePackaging(e.target.checked)}
                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
              />
            </div>
          </div>

          {/* Patron Summary Card */}
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              padding: 'var(--space-6)',
              height: 'fit-content',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-4)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
              Patronage Summary
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: 'var(--font-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Subtotal</span>
                <PriceLabel amount={subtotal} size="sm" />
              </div>
              {includeHeritagePackaging && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Heritage Kolam Packaging</span>
                  <PriceLabel amount={HERITAGE_PACKAGING_COST} size="sm" />
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Heritage Provenance Certificate</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>Complimentary</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                <strong style={{ color: 'var(--color-primary-dark)', fontSize: 'var(--font-base)' }}>Total Investment</strong>
                <PriceLabel amount={totalAmount} size="lg" />
              </div>
            </div>

            {/* Direct Patronage Impact Note */}
            <div
              style={{
                backgroundColor: 'var(--color-gold-light)',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: 'var(--font-xs)',
                color: 'var(--color-primary-dark)',
              }}
            >
              <HeartHandshake size={20} style={{ flexShrink: 0 }} />
              <span>
                <strong>Direct Patronage Impact:</strong> 85%+ of this purchase proceeds flow directly to master artisan families.
              </span>
            </div>

            <Button variant="primary" size="lg" fullWidth to={ROUTES.CHECKOUT} rightIcon={<ArrowRight size={18} />}>
              Proceed to Secure Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
