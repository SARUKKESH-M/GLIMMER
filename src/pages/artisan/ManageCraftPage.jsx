import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { TextArea } from '../../components/forms/TextArea/TextArea';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { FileUpload } from '../../components/forms/FileUpload/FileUpload';
import { Button } from '../../components/common/Button/Button';
import { Badge } from '../../components/common/Badge/Badge';
import { ROUTES, CRAFT_DISCIPLINES } from '../../config/constants';
import { PRODUCTS } from '../../data/mockData';
import { useNotification } from '../../context/NotificationContext';
import { Save, CheckCircle, ArrowLeft } from 'lucide-react';

export const ManageCraftPage = () => {
  const { id } = useParams();
  const isEditing = !!id;
  const existing = PRODUCTS.find((p) => p.id === id);

  const [title, setTitle] = useState(existing?.title || '');
  const [discipline, setDiscipline] = useState(existing?.discipline || 'paintings');
  const [district, setDistrict] = useState(existing?.district || 'Thanjavur');
  const [giNo, setGiNo] = useState(existing?.giCertificateNo || 'GI-TN-PT-002');
  const [price, setPrice] = useState(existing?.price || 48000);
  const [dimensions, setDimensions] = useState(existing?.dimensions || '24 x 18 inches');
  const [craftTime, setCraftTime] = useState(existing?.craftTime || '45 Days');
  const [materials, setMaterials] = useState(existing?.materials || '22k Gold Leaf, Teak Wood, Jaipur Stones');
  const [description, setDescription] = useState(existing?.shortDescription || '');

  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const handleSave = (e) => {
    e.preventDefault();
    addNotification(isEditing ? 'Masterwork updated successfully!' : 'New craft piece published to GLIMMER catalog.', 'success');
    navigate(ROUTES.MY_PRODUCTS);
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-warm)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />} to={ROUTES.MY_PRODUCTS}>
            Back to Inventory
          </Button>
        </div>

        <SectionHeader
          subtitle="Craft Studio Management"
          title={isEditing ? 'Edit Masterwork Listing' : 'Publish New Heritage Craft'}
          description="Document technical specifications, GI certification details, and price."
          align="left"
        />

        <form onSubmit={handleSave} style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}>
          <TextInput
            label="Masterwork Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Thanjavur Royal Saraswati 22k Gold Foil Painting"
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <Dropdown
              label="Craft Discipline"
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              options={CRAFT_DISCIPLINES}
            />
            <TextInput
              label="District / Origin"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g. Swamimalai, Thanjavur"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <TextInput
              label="GI Certificate Number"
              value={giNo}
              onChange={(e) => setGiNo(e.target.value)}
              placeholder="e.g. GI-TN-PT-002"
              required
            />
            <TextInput
              label="Patron Price (INR ₹)"
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <TextInput
              label="Dimensions"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder="e.g. 24 x 18 inches"
            />
            <TextInput
              label="Crafting Time Required"
              value={craftTime}
              onChange={(e) => setCraftTime(e.target.value)}
              placeholder="e.g. 45 Days of Handcrafting"
            />
          </div>

          <TextInput
            label="Materials & Ingredients"
            value={materials}
            onChange={(e) => setMaterials(e.target.value)}
            placeholder="e.g. 22k Gold Leaf, Teak Wood, Unpolished Kemps"
          />

          <TextArea
            label="Short Craft Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the aesthetic inspiration, historical context, and finish..."
            rows={4}
          />

          <FileUpload label="Upload High-Resolution Studio Photos & Craft Videos" />

          <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem' }}>
            <Button type="button" variant="outline" size="lg" to={ROUTES.MY_PRODUCTS}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="lg" fullWidth leftIcon={<CheckCircle size={18} />}>
              {isEditing ? 'Update Masterwork Listing' : 'Publish Masterwork Listing'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
