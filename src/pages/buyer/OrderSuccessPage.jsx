import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { ROUTES } from '../../config/constants';
import { CheckCircle2, ShieldCheck, Truck, ArrowRight, Home } from 'lucide-react';

export const OrderSuccessPage = () => {
  const location = useLocation();
  const order = location.state?.order || {
    orderId: 'GLM-8492-THJ',
    status: 'CONFIRMED',
    estimatedDelivery: 'Oct 24 - Oct 28',
    totalAmount: 48500,
  };

  return (
    <div style={{ padding: 'var(--space-16) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '640px', margin: '0 auto' }}>
        
        {/* Animated Checkmark Circle */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-success-bg)',
          color: 'var(--color-success)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--space-4)',
          border: '2px solid var(--color-success)',
        }}>
          <CheckCircle2 size={48} />
        </div>

        <Badge variant="gold" style={{ marginBottom: '1rem' }}>Patronage Confirmed</Badge>
        
        <h1 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: 'var(--color-primary-dark)', marginBottom: '0.5rem' }}>
          Vanakkam, Order Confirmed!
        </h1>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-sm)', lineHeight: '1.6', marginBottom: 'var(--space-8)' }}>
          Your patronage request has been registered. The master artisan family has been notified to begin preparing your GI-certified masterpiece.
        </p>

        {/* Order Meta Box */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          padding: 'var(--space-6)',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'left',
          marginBottom: 'var(--space-8)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-3)',
          fontSize: 'var(--font-sm)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--color-border)', paddingBottom: '0.75rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Order Reference</span>
            <strong style={{ color: 'var(--color-primary-dark)' }}>{order.orderId}</strong>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--color-border)', paddingBottom: '0.75rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Estimated Delivery</span>
            <strong style={{ color: 'var(--color-primary-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <Truck size={16} /> {order.estimatedDelivery}
            </strong>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Total Amount Paid</span>
            <PriceLabel amount={order.totalAmount} size="md" />
          </div>
        </div>

        {/* Physical Certificate Note */}
        <div style={{
          backgroundColor: 'var(--color-bg-warm)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border-gold)',
          padding: 'var(--space-4)',
          marginBottom: 'var(--space-8)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          textAlign: 'left',
        }}>
          <ShieldCheck size={28} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
          <div>
            <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-xs)' }}>
              Physical Certificate of Provenance Enclosed
            </strong>
            <span style={{ fontSize: 'var(--font-2xs)', color: 'var(--color-text-muted)' }}>
              Signed by the master artisan with documented craft hours and GI registration details.
            </span>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', justifyContent: 'center' }}>
          <Button variant="primary" size="lg" to={ROUTES.BUYER_DASHBOARD} rightIcon={<ArrowRight size={18} />}>
            Track Your Heritage Lineage
          </Button>
          <Button variant="outline" size="lg" to={ROUTES.MARKETPLACE} leftIcon={<Home size={18} />}>
            Return to Marketplace
          </Button>
        </div>
      </div>
    </div>
  );
};
