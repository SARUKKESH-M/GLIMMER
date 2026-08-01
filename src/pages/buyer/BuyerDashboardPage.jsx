import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useUser } from '../../context/UserContext';
import { useNotification } from '../../context/NotificationContext';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { DashboardCard } from '../../components/cards/DashboardCard/DashboardCard';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { ROUTES } from '../../config/constants';
import { orderService } from '../../services/orderService';
import { ShoppingBag, Heart, BookOpen, Truck, RefreshCw, XCircle } from 'lucide-react';

export const BuyerDashboardPage = () => {
  const { user } = useAuth();
  const { wishlist, savedStories } = useUser();
  const { addNotification } = useNotification();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await orderService.getOrders();
      if (res?.status === 'success' && res.data) {
        setOrders(res.data);
      }
    } catch (err) {
      console.warn('[BuyerDashboard] Failed to fetch orders:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleCancelOrder = async (orderId) => {
    try {
      const res = await orderService.cancelOrder(orderId);
      if (res?.status === 'success') {
        addNotification('Order cancelled successfully.', 'info');
        await fetchOrders();
      }
    } catch (err) {
      addNotification(err.message || 'Failed to cancel order.', 'error');
    }
  };

  const patronName = user?.full_name || user?.name || 'Patron';
  const activeOrdersCount = orders.filter((o) => o.status !== 'CANCELLED' && o.status !== 'DELIVERED').length;
  const recentOrder = orders[0];

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        {/* Header Greeting */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: 'var(--space-8)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-4)',
          }}
        >
          <div>
            <Badge variant="gold">Patron Hub</Badge>
            <h1
              style={{
                fontFamily: 'var(--font-family-display)',
                fontSize: 'var(--font-3xl)',
                color: 'var(--color-primary-dark)',
                marginTop: '0.25rem',
              }}
            >
              Vanakkam, {patronName}!
            </h1>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
              {user?.district || 'Tamil Nadu'} • Collector of Authentic Heritage
            </p>
          </div>

          <Button variant="outline" size="md" to={ROUTES.BUYER_PROFILE}>
            View Account Settings
          </Button>
        </div>

        {/* Patron KPI Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-6)',
            marginBottom: 'var(--space-12)',
          }}
        >
          <DashboardCard
            label="Total / Active Orders"
            value={`${orders.length} Total (${activeOrdersCount} Active)`}
            trend={recentOrder ? `Latest: #${recentOrder.order_number}` : 'No orders yet'}
            icon={<ShoppingBag size={24} />}
          />
          <DashboardCard
            label="Wishlist Masterworks"
            value={`${wishlist.length} Saved`}
            trend="GI Certified"
            icon={<Heart size={24} />}
          />
          <DashboardCard
            label="Saved Heritage Stories"
            value={`${savedStories.length} Articles`}
            trend="Thanjavur Archives"
            icon={<BookOpen size={24} />}
          />
        </div>

        {/* Orders Section */}
        <div style={{ marginBottom: 'var(--space-12)' }}>
          <SectionHeader
            subtitle="Order History & Tracking"
            title="Your Heritage Acquisitions"
            description="Track your active orders and review your past patronage transactions."
          />

          {loading ? (
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Loading order history...</p>
          ) : orders.length === 0 ? (
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border)',
                textAlign: 'center',
              }}
            >
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>You have not placed any orders yet.</p>
              <Button variant="primary" size="md" to={ROUTES.MARKETPLACE}>
                Explore Marketplace
              </Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid var(--color-border-gold)',
                    padding: 'var(--space-6)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 'var(--space-4)',
                      gap: 'var(--space-2)',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 'var(--font-2xs)',
                          color: 'var(--color-gold-dark)',
                          fontWeight: 'bold',
                          textTransform: 'uppercase',
                        }}
                      >
                        Order #{order.order_number} • {new Date(order.created_at).toLocaleDateString()}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-family-display)',
                          fontSize: 'var(--font-lg)',
                          color: 'var(--color-primary-dark)',
                        }}
                      >
                        Total Investment: <PriceLabel amount={order.total_amount} size="md" inline />
                      </h3>
                    </div>
                    <Badge
                      variant={
                        order.status === 'DELIVERED'
                          ? 'success'
                          : order.status === 'CANCELLED'
                          ? 'error'
                          : 'gold'
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>

                  {/* Order Items list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                    {order.items?.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                          fontSize: 'var(--font-xs)',
                          borderBottom: '1px solid var(--color-bg-warm)',
                          paddingBottom: '0.5rem',
                        }}
                      >
                        {item.product?.gallery?.[0]?.image_url && (
                          <img
                            src={item.product.gallery[0].image_url}
                            alt={item.product?.title}
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}
                          />
                        )}
                        <div style={{ flex: 1 }}>
                          <strong>{item.product?.title || `Product #${item.product_id}`}</strong>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>
                            Qty: {item.quantity} • Unit Price: ₹{item.price_at_purchase}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 'var(--space-4)',
                      borderTop: '1px dashed var(--color-border)',
                      paddingTop: '1rem',
                    }}
                  >
                    <div style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)' }}>
                      Shipping Address: <strong>{order.shipping_address}</strong>
                      {order.tracking_number && (
                        <span> • Tracking #: <strong>{order.tracking_number}</strong></span>
                      )}
                    </div>
                    {order.status === 'PENDING' && (
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<XCircle size={14} />}
                        onClick={() => handleCancelOrder(order.id)}
                      >
                        Cancel Pending Order
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
