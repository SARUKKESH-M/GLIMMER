import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { DashboardCard } from '../../components/cards/DashboardCard/DashboardCard';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { ROUTES } from '../../config/constants';
import { orderService } from '../../services/orderService';
import { Plus, BookOpen, ShoppingBag, Eye, TrendingUp, Clock, ArrowRight } from 'lucide-react';

export const ArtisanDashboardPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArtisanOrders = async () => {
      try {
        setLoading(true);
        const res = await orderService.getOrders();
        if (res?.status === 'success' && res.data) {
          setOrders(res.data);
        }
      } catch (err) {
        console.warn('[ArtisanDashboard] Failed to fetch orders:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchArtisanOrders();
  }, []);

  const artisanName = user?.full_name || user?.name || 'Artisan';
  const pendingOrders = orders.filter((o) => ['PENDING', 'ACCEPTED', 'PREPARING'].includes(o.status));
  const totalRevenue = orders.filter((o) => o.status !== 'CANCELLED').reduce((sum, o) => sum + (o.total_amount || 0), 0);

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-warm)' }}>
      <div className="container">
        {/* Studio Banner */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border-gold)',
            padding: 'var(--space-8) var(--space-6)',
            boxShadow: 'var(--shadow-md)',
            marginBottom: 'var(--space-8)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-4)',
          }}
        >
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Badge variant="gold">Master Artisan Studio Hub</Badge>
              <Badge variant="success">GI Certified Guild</Badge>
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-family-display)',
                fontSize: 'var(--font-3xl)',
                color: 'var(--color-primary-dark)',
              }}
            >
              Vanakkam, Master {artisanName}!
            </h1>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
              {user?.district || 'Tamil Nadu'} Precinct • Heritage Artist Studio
            </p>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button variant="outline" size="md" leftIcon={<BookOpen size={16} />} to={ROUTES.STORY_WIZARD}>
              Update Lineage Story
            </Button>
            <Button variant="primary" size="md" leftIcon={<Plus size={16} />} to={ROUTES.MANAGE_CRAFT}>
              + Add New Craft Piece
            </Button>
          </div>
        </div>

        {/* Studio KPI Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-6)',
            marginBottom: 'var(--space-12)',
          }}
        >
          <DashboardCard
            label="Total Patronage Earned"
            value={`₹ ${totalRevenue.toLocaleString('en-IN')}`}
            trend="Active Patronage"
            icon={<TrendingUp size={24} />}
          />
          <DashboardCard
            label="Total Orders Received"
            value={`${orders.length} Orders`}
            trend={`${pendingOrders.length} Active`}
            icon={<ShoppingBag size={24} />}
          />
          <DashboardCard
            label="Lineage Story Reads"
            value="1,240 Views"
            trend="Guild Certified"
            icon={<Eye size={24} />}
          />
          <DashboardCard
            label="Awaiting Shipment"
            value={`${pendingOrders.length} Orders`}
            trend={pendingOrders.length > 0 ? 'Requires Action' : 'All Clear'}
            icon={<Clock size={24} />}
          />
        </div>

        {/* Recent Orders Overview */}
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: 'var(--space-12)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
            <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
              Incoming Orders ({pendingOrders.length} Active)
            </h3>
            <Button variant="outline" size="sm" to={ROUTES.MANAGE_ORDERS} rightIcon={<ArrowRight size={14} />}>
              View All Orders
            </Button>
          </div>

          {loading ? (
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Loading incoming orders...</p>
          ) : pendingOrders.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)', padding: '1rem 0' }}>No active orders awaiting dispatch.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {pendingOrders.slice(0, 3).map((ord) => (
                <div
                  key={ord.id}
                  style={{
                    backgroundColor: 'var(--color-bg-warm)',
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-3)',
                    fontSize: 'var(--font-xs)',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--color-primary-dark)', display: 'block' }}>
                      {ord.items?.[0]?.product?.title || `Order #${ord.order_number}`}
                    </strong>
                    <span style={{ color: 'var(--color-text-muted)' }}>
                      Order #{ord.order_number} • Date: {new Date(ord.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <PriceLabel amount={ord.total_amount} size="sm" />
                    <Badge variant="warning">{ord.status}</Badge>
                    <Button variant="primary" size="sm" to={ROUTES.MANAGE_ORDERS}>
                      Dispatch Order
                    </Button>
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
