import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { SearchInput } from '../../components/forms/SearchInput/SearchInput';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { Modal } from '../../components/feedback/Modal/Modal';
import { PRODUCTS } from '../../data/mockData';
import { ROUTES, CRAFT_DISCIPLINES } from '../../config/constants';
import { useNotification } from '../../context/NotificationContext';
import { Plus, Edit3, Trash2, Copy, Eye, Archive } from 'lucide-react';

export const MyProductsPage = () => {
  const [activeTab, setActiveTab] = useState('active'); // active | drafts | out_of_stock
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [deleteProduct, setDeleteProduct] = useState(null);

  const { addNotification } = useNotification();

  const handleDuplicate = (product) => {
    addNotification(`Duplicated "${product.title}" as new draft.`, 'info');
  };

  const handleConfirmDelete = () => {
    addNotification(`Archived "${deleteProduct?.title}".`, 'success');
    setDeleteProduct(null);
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-warm)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
          <SectionHeader
            subtitle="Studio Inventory"
            title="My Craft Masterworks"
            description="Manage your active listings, drafts, and catalog status."
            align="left"
          />
          <Button variant="primary" size="md" leftIcon={<Plus size={16} />} to={ROUTES.MANAGE_CRAFT}>
            + Add New Craft Piece
          </Button>
        </div>

        {/* Tab Controls & Search Bar */}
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
          <div style={{ display: 'flex', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem' }}>
            {[
              { id: 'active', label: 'Active (6)' },
              { id: 'drafts', label: 'Drafts (2)' },
              { id: 'out_of_stock', label: 'Out of Stock (1)' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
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
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-3)' }}>
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by craft title or GI tag..."
            />
            <Dropdown
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              options={CRAFT_DISCIPLINES}
            />
          </div>
        </div>

        {/* Masterwork Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
          {PRODUCTS.map((product) => (
            <div key={product.id} style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                  <Badge variant="gold">Active</Badge>
                </div>
              </div>

              <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>{product.giCertificateNo}</span>
                <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-base)', color: 'var(--color-primary-dark)' }}>
                  {product.title}
                </h3>
                <PriceLabel amount={product.price} size="md" />

                <div style={{ marginTop: 'auto', paddingTop: 'var(--space-3)', borderTop: '1px dashed var(--color-border)', display: 'flex', gap: 'var(--space-2)', justifyContent: 'space-between' }}>
                  <Button variant="outline" size="sm" to={ROUTES.MANAGE_CRAFT_EDIT.replace(':id', product.id)} leftIcon={<Edit3 size={14} />}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDuplicate(product)} aria-label="Duplicate">
                    <Copy size={16} />
                  </Button>
                  <Button variant="ghost" size="sm" to={ROUTES.PRODUCT_DETAILS.replace(':id', product.id)} aria-label="Preview">
                    <Eye size={16} />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setDeleteProduct(product)} aria-label="Delete">
                    <Trash2 size={16} style={{ color: 'var(--color-error)' }} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delete Confirmation Modal */}
        <Modal isOpen={!!deleteProduct} onClose={() => setDeleteProduct(null)} title="Confirm Archival">
          <div style={{ padding: '0.5rem 0' }}>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              Are you sure you want to archive <strong>"{deleteProduct?.title}"</strong>? It will no longer be visible to patrons in the marketplace.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <Button variant="outline" size="md" fullWidth onClick={() => setDeleteProduct(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" fullWidth onClick={handleConfirmDelete}>
                Archive Masterwork
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};
