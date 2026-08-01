import React, { useState, useMemo } from 'react';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { ProductGrid } from '../../components/sections/ProductGrid/ProductGrid';
import { SearchInput } from '../../components/forms/SearchInput/SearchInput';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { Modal } from '../../components/feedback/Modal/Modal';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { PRODUCTS } from '../../data/mockData';
import { ROUTES, CRAFT_DISCIPLINES } from '../../config/constants';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { Filter, Check, ShoppingBag, Eye } from 'lucide-react';

export const MarketplacePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [giOnly, setGiOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { addToCart } = useCart();
  const { addNotification } = useNotification();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.artisanName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.district.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesDiscipline =
        selectedDiscipline === 'all' || product.discipline === selectedDiscipline;

      const matchesGi = !giOnly || product.giCertified;

      return matchesSearch && matchesDiscipline && matchesGi;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0; // featured default
    });
  }, [searchTerm, selectedDiscipline, giOnly, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    addNotification(`Added "${product.title}" to your patronage collection.`, 'success');
    setQuickViewProduct(null);
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        <SectionHeader
          subtitle="GI-Certified Marketplace"
          title="Masterpieces of Tamil Nadu"
          description="Explore authentic handwoven silks, 22k gold paintings, and bronze icons directly from master artisan families."
        />

        {/* Filter & Controls Bar */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-4)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: 'var(--space-8)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-3)', alignItems: 'center' }}>
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by craft, artisan, or district..."
            />
            <Dropdown
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'featured', label: 'Sort by: Featured Heritage' },
                { value: 'price-low', label: 'Price: Low to High' },
                { value: 'price-high', label: 'Price: High to Low' },
              ]}
            />
          </div>

          {/* Discipline Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
            {CRAFT_DISCIPLINES.map((disc) => {
              const active = selectedDiscipline === disc.id;
              return (
                <button
                  key={disc.id}
                  onClick={() => setSelectedDiscipline(disc.id)}
                  style={{
                    padding: '0.375rem 0.875rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: 'var(--font-xs)',
                    fontWeight: active ? 'var(--font-weight-semibold)' : 'var(--font-weight-medium)',
                    backgroundColor: active ? 'var(--color-primary-dark)' : 'var(--color-bg-warm)',
                    color: active ? '#FFFFFF' : 'var(--color-text-secondary)',
                    border: '1px solid',
                    borderColor: active ? 'var(--color-primary-dark)' : 'var(--color-border)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {disc.label}
                </button>
              );
            })}

            {/* GI Only Toggle */}
            <button
              onClick={() => setGiOnly(!giOnly)}
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                padding: '0.375rem 0.875rem',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--font-xs)',
                fontWeight: 'var(--font-weight-semibold)',
                backgroundColor: giOnly ? 'var(--color-gold-light)' : 'transparent',
                color: giOnly ? 'var(--color-primary-dark)' : 'var(--color-text-muted)',
                border: '1px solid',
                borderColor: giOnly ? 'var(--color-gold)' : 'var(--color-border)',
                cursor: 'pointer',
              }}
            >
              {giOnly && <Check size={14} />} GI Certified Only
            </button>
          </div>
        </div>

        {/* Product Grid Catalog */}
        <ProductGrid products={filteredProducts} />

        {/* Quick View Modal */}
        <Modal
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          title={quickViewProduct?.title}
        >
          {quickViewProduct && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
              />
              <div>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                  By Master {quickViewProduct.artisanName} • {quickViewProduct.district}
                </span>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                  {quickViewProduct.shortDescription}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                <PriceLabel amount={quickViewProduct.price} size="lg" />
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<ShoppingBag size={18} />}
                  onClick={() => handleAddToCart(quickViewProduct)}
                >
                  Add to Collection
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};
