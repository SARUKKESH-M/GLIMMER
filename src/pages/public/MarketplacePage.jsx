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
import { CRAFT_DISCIPLINES } from '../../config/constants';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { Check, ShoppingBag } from 'lucide-react';

export const MarketplacePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [giOnly, setGiOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { addToCart } = useCart();
  const { addNotification } = useNotification();

  // Reset subcategory on category change
  const handleCategoryChange = (categoryKey) => {
    setSelectedDiscipline(categoryKey);
    setSelectedSubcategory('all');
  };

  // Derive subcategories for current category dynamically
  const availableSubcategories = useMemo(() => {
    let baseProducts = PRODUCTS;
    if (selectedDiscipline !== 'all') {
      baseProducts = PRODUCTS.filter(p =>
        p.discipline === selectedDiscipline ||
        (selectedDiscipline === 'metalcraft' && (p.discipline === 'sculpture' || p.discipline === 'metalcraft')) ||
        (selectedDiscipline === 'woodwork' && (p.discipline === 'woodwork' || p.discipline === 'toys'))
      );
    }
    const subcatMap = new Map();
    baseProducts.forEach(p => {
      const label = p.disciplineLabel || p.subcategory;
      if (label) {
        if (!subcatMap.has(label)) {
          subcatMap.set(label, {
            name: label,
            count: 1,
            heroImage: p.image,
            state: p.state,
            district: p.district,
            shortDesc: p.shortDescription
          });
        } else {
          subcatMap.get(label).count += 1;
        }
      }
    });
    return Array.from(subcatMap.values());
  }, [selectedDiscipline]);

  // Representative Subcategory Hero Info
  const activeSubcategoryInfo = useMemo(() => {
    if (selectedSubcategory === 'all') return null;
    return availableSubcategories.find(s => s.name === selectedSubcategory) || null;
  }, [selectedSubcategory, availableSubcategories]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.artisanName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.disciplineLabel && product.disciplineLabel.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (product.subcategory && product.subcategory.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory =
        selectedDiscipline === 'all' ||
        product.discipline === selectedDiscipline ||
        (selectedDiscipline === 'metalcraft' && (product.discipline === 'sculpture' || product.discipline === 'metalcraft')) ||
        (selectedDiscipline === 'woodwork' && (product.discipline === 'woodwork' || product.discipline === 'toys'));

      const matchesSubcategory =
        selectedSubcategory === 'all' ||
        product.disciplineLabel === selectedSubcategory ||
        product.subcategory === selectedSubcategory;

      const matchesGi = !giOnly || product.giCertified;

      return matchesSearch && matchesCategory && matchesSubcategory && matchesGi;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [searchTerm, selectedDiscipline, selectedSubcategory, giOnly, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product);
    addNotification(`Added "${product.title}" to your patronage collection.`, 'success');
    setQuickViewProduct(null);
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        <SectionHeader
          subtitle="GI-Certified Indian Heritage Marketplace"
          title="Masterpieces of Indian Craftsmanship"
          description="Explore authentic handwoven silks, 22k gold paintings, bronze icons, and regional crafts directly from master artisan families."
        />

        {/* Level 1: Category Navigation Tabs */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-4)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: 'var(--space-6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-3)', alignItems: 'center' }}>
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by craft, saree, painting, artisan, or district..."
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

          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-3)' }}>
            {CRAFT_DISCIPLINES.map((disc) => {
              const active = selectedDiscipline === disc.id;
              return (
                <button
                  key={disc.id}
                  onClick={() => handleCategoryChange(disc.id)}
                  style={{
                    padding: '0.5rem 1rem',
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

            <button
              onClick={() => setGiOnly(!giOnly)}
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.375rem',
                padding: '0.5rem 1rem',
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

          {/* Level 2: Subcategory Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
            <span style={{ fontSize: 'var(--font-xs)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-text-muted)', marginRight: '0.25rem' }}>
              Subcategories:
            </span>
            <button
              onClick={() => setSelectedSubcategory('all')}
              style={{
                padding: '0.375rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-xs)',
                fontWeight: selectedSubcategory === 'all' ? 'var(--font-weight-semibold)' : 'var(--font-weight-normal)',
                backgroundColor: selectedSubcategory === 'all' ? 'var(--color-gold)' : 'var(--color-bg-warm)',
                color: selectedSubcategory === 'all' ? '#FFFFFF' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
              }}
            >
              All Subcategories ({availableSubcategories.reduce((sum, s) => sum + s.count, 0)})
            </button>

            {availableSubcategories.map((subcat) => {
              const active = selectedSubcategory === subcat.name;
              return (
                <button
                  key={subcat.name}
                  onClick={() => setSelectedSubcategory(subcat.name)}
                  style={{
                    padding: '0.375rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--font-xs)',
                    fontWeight: active ? 'var(--font-weight-semibold)' : 'var(--font-weight-normal)',
                    backgroundColor: active ? 'var(--color-gold)' : 'var(--color-surface)',
                    color: active ? '#FFFFFF' : 'var(--color-text-secondary)',
                    border: '1px solid',
                    borderColor: active ? 'var(--color-gold)' : 'var(--color-border)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {subcat.name} ({subcat.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Subcategory Representative Hero Card */}
        {activeSubcategoryInfo && (
          <div style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-gold)',
            padding: 'var(--space-6)',
            marginBottom: 'var(--space-8)',
            display: 'grid',
            gridTemplateColumns: '120px 1fr',
            gap: 'var(--space-6)',
            alignItems: 'center',
            boxShadow: 'var(--shadow-md)',
          }}>
            <img
              src={activeSubcategoryInfo.heroImage}
              alt={activeSubcategoryInfo.name}
              style={{
                width: '120px',
                height: '120px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)',
                border: '2px solid var(--color-gold)',
              }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <Badge variant="gold">{activeSubcategoryInfo.district}, {activeSubcategoryInfo.state}</Badge>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                  {activeSubcategoryInfo.count} Verified Masterpieces
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)', margin: '0.25rem 0' }}>
                {activeSubcategoryInfo.name} Collection
              </h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                {activeSubcategoryInfo.shortDesc}
              </p>
            </div>
          </div>
        )}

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
