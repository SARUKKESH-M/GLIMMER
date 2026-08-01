import React, { useState, useEffect, useCallback } from 'react';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { useNotification } from '../../context/NotificationContext';
import { orderService } from '../../services/orderService';
import { Truck, CheckCircle2, Clock, MapPin, User, PackageCheck, Play, Box } from 'lucide-react';

export const ManageOrdersPage = () => {
  const [activeTab, setActiveTab] = useState('active'); // active | shipped | delivered | all
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addNotification } = useNotification();

  const fetchArtisanOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await orderService.getOrders();
      if (res?.status === 'success' && res.data) {
        setOrders(res.data);
      }
    } catch (err) {
      console.warn('[ManageOrders] Failed to fetch artisan orders:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArtisanOrders();
  }, [fetchArtisanOrders]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const trackingCode = newStatus === 'SHIPPED' ? `TRK-${Math.floor(100000 + Math.random() * 900000)}` : null;
      const res = await orderService.updateOrderStatus(orderId, newStatus, trackingCode);
      if (res?.status === 'success') {
        addNotification(`Order status updated to '${newStatus}'.`, 'success');
        await fetchArtisanOrders();
      }
    } catch (err) {
      addNotification(err.message || 'Failed to update order status.', 'error');
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'active') return ['PENDING', 'ACCEPTED', 'PREPARING'].includes(o.status);
    if (activeTab === 'shipped') return o.status === 'SHIPPED';
    if (activeTab === 'delivered') return o.status === 'DELIVERED';
    return true;
  });

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-warm)' }}>
      <div className="container">
        <SectionHeader
          subtitle="Studio Fulfillment & Logistics"
          title="Manage Patron Orders"
          description="Fulfill active orders, generate Certificates of Provenance, and dispatch handcrafts."
        />

        {/* Tab Controls */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: 'var(--space-8)',
            display: 'flex',
            gap: 'var(--space-2)',
            flexWrap: 'wrap',
          }}
        >
          {[
            { id: 'active', label: `Active (${orders.filter((o) => ['PENDING', 'ACCEPTED', 'PREPARING'].includes(o.status)).length})` },
            { id: 'shipped', label: `Shipped (${orders.filter((o) => o.status === 'SHIPPED').length})` },
            { id: 'delivered', label: `Delivered (${orders.filter((o) => o.status === 'DELIVERED').length})` },
            { id: 'all', label: `All Orders (${orders.length})` },
          ].map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-xs)',
                  fontWeight: active ? 'bold' : 'medium',
                  backgroundColor: active ? 'var(--color-primary-dark)' : 'transparent',
                  color: active ? '#FFFFFF' : 'var(--color-text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Order Cards */}
        {loading ? (
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Loading artisan orders...</p>
        ) : filteredOrders.length === 0 ? (
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              textAlign: 'center',
            }}
          >
            <p style={{ color: 'var(--color-text-muted)' }}>No orders in this status category.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {filteredOrders.map((ord) => (
              <div
                key={ord.id}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--color-border-gold)',
                  padding: 'var(--space-6)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-4)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <Badge variant="gold">Order #{ord.order_number}</Badge>
                      <Badge variant="success">{ord.status}</Badge>
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-family-display)',
                        fontSize: 'var(--font-lg)',
                        color: 'var(--color-primary-dark)',
                      }}
                    >
                      {ord.items?.[0]?.product?.title || `Order with ${ord.items?.length || 1} items`}
                    </h3>
                  </div>
                  <PriceLabel amount={ord.total_amount} size="lg" />
                </div>

                {/* Order Info Grid */}
                <div
                  style={{
                    backgroundColor: 'var(--color-bg-warm)',
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 'var(--space-3)',
                    fontSize: 'var(--font-xs)',
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Buyer ID</span>
                    <strong
                      style={{
                        color: 'var(--color-primary-dark)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <User size={14} /> Buyer #{ord.buyer_id}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Shipping Address</span>
                    <strong
                      style={{
                        color: 'var(--color-primary-dark)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <MapPin size={14} /> {ord.shipping_address}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Payment Method</span>
                    <strong style={{ color: 'var(--color-primary-dark)' }}>{ord.payment_method}</strong>
                  </div>
                </div>

                {/* Actions Bar */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-3)',
                    borderTop: '1px dashed var(--color-border)',
                    paddingTop: '1rem',
                  }}
                >
                  <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                    Placed on {new Date(ord.created_at).toLocaleString()}
                    {ord.tracking_number && ` • Tracking: ${ord.tracking_number}`}
                  </span>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    {ord.status === 'PENDING' && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Play size={14} />}
                        onClick={() => handleUpdateStatus(ord.id, 'ACCEPTED')}
                      >
                        Accept Order
                      </Button>
                    )}
                    {ord.status === 'ACCEPTED' && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Box size={14} />}
                        onClick={() => handleUpdateStatus(ord.id, 'PREPARING')}
                      >
                        Mark Preparing
                      </Button>
                    )}
                    {ord.status === 'PREPARING' && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Truck size={14} />}
                        onClick={() => handleUpdateStatus(ord.id, 'SHIPPED')}
                      >
                        Dispatch & Mark Shipped
                      </Button>
                    )}
                    {ord.status === 'SHIPPED' && (
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<CheckCircle2 size={14} />}
                        onClick={() => handleUpdateStatus(ord.id, 'DELIVERED')}
                      >
                        Mark Delivered
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
