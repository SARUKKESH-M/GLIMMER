import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ARTISANS, PRODUCTS } from '../../data/mockData';
import { Avatar } from '../../components/common/Avatar/Avatar';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { ProductGrid } from '../../components/sections/ProductGrid/ProductGrid';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Modal } from '../../components/feedback/Modal/Modal';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { TextArea } from '../../components/forms/TextArea/TextArea';
import { useNotification } from '../../context/NotificationContext';
import { MapPin, Award, Play, MessageSquare, ShieldCheck, Hammer } from 'lucide-react';

export const ArtisanProfilePage = () => {
  const { id } = useParams();
  const artisan = ARTISANS.find((a) => a.id === id) || ARTISANS[0];
  const artisanProducts = PRODUCTS.filter((p) => p.artisanId === artisan.id || p.artisanName === artisan.name);

  const [isCommissionOpen, setIsCommissionOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [commissionDesc, setCommissionDesc] = useState('');
  const { addNotification } = useNotification();

  const handleCommissionSubmit = (e) => {
    e.preventDefault();
    addNotification(`Bespoke commission inquiry sent to Sthapathi ${artisan.name}.`, 'success');
    setIsCommissionOpen(false);
    setCommissionDesc('');
  };

  return (
    <div style={{ backgroundColor: 'var(--color-bg-parchment)', minHeight: '100vh' }}>
      {/* Cover Image Header */}
      <div style={{ position: 'relative', height: '320px', width: '100%', overflow: 'hidden' }}>
        <img
          src={artisan.coverImage}
          alt={artisan.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 30%, rgba(15, 23, 42, 0.85) 100%)',
        }} />
      </div>

      <div className="container" style={{ marginTop: '-80px', position: 'relative', zIndex: 10, paddingBottom: 'var(--space-16)' }}>
        {/* Profile Card Header */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-xl)',
          marginBottom: 'var(--space-12)',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <Avatar src={artisan.avatar} name={artisan.name} size="lg" />
              <div>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <Badge variant="gold">{artisan.giTag}</Badge>
                </div>
                <h1 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: 'var(--color-primary-dark)' }}>
                  {artisan.name}
                </h1>
                <span style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                  {artisan.title} • {artisan.generation}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <Button
                variant="outline"
                size="md"
                leftIcon={<Play size={16} fill="currentColor" />}
                onClick={() => setIsVideoOpen(true)}
              >
                Watch Craft Video
              </Button>
              <Button
                variant="primary"
                size="md"
                leftIcon={<MessageSquare size={16} />}
                onClick={() => setIsCommissionOpen(true)}
              >
                Commission Bespoke Work
              </Button>
            </div>
          </div>

          <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7', marginTop: 'var(--space-6)', fontSize: 'var(--font-base)' }}>
            {artisan.bio}
          </p>

          {/* Quick Specs Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-4)',
            marginTop: 'var(--space-6)',
            paddingTop: 'var(--space-6)',
            borderTop: '1px dashed var(--color-border)',
            fontSize: 'var(--font-xs)',
          }}>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>District / Region</span>
              <strong style={{ color: 'var(--color-primary-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={14} /> {artisan.district}
              </strong>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Specialization</span>
              <strong style={{ color: 'var(--color-primary-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Hammer size={14} /> {artisan.specialty}
              </strong>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-muted)', display: 'block' }}>Awards & Recognition</span>
              <strong style={{ color: 'var(--color-gold-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                <Award size={14} /> {artisan.awards}
              </strong>
            </div>
          </div>
        </div>

        {/* Master Catalog */}
        <SectionHeader
          subtitle="Heritage Archives"
          title={`Crafted by ${artisan.name}`}
          description={`Browse active GI-certified pieces crafted in the ${artisan.district} studio.`}
        />
        <ProductGrid products={artisanProducts.length > 0 ? artisanProducts : PRODUCTS} />

        {/* Workshop Information Card */}
        <div style={{
          backgroundColor: 'var(--color-bg-warm)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border-gold)',
          marginTop: 'var(--space-16)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-3)',
        }}>
          <Badge variant="gold">Studio Location</Badge>
          <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
            Heritage Workshop Address
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-sm)' }}>
            {artisan.workshopAddress}
          </p>
          <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
            Visits by prior appointment for serious patrons and art collectors.
          </span>
        </div>
      </div>

      {/* Commission Work Modal */}
      <Modal isOpen={isCommissionOpen} onClose={() => setIsCommissionOpen(false)} title={`Commission Bespoke Work — Sthapathi ${artisan.name}`}>
        <form onSubmit={handleCommissionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: '1rem' }}>
          <TextInput label="Your Name" defaultValue="Arjun" required />
          <TextInput label="Email Address" defaultValue="arjun@glimmer.in" type="email" required />
          <TextArea
            label="Bespoke Requirements"
            placeholder="Describe the desired dimensions, iconography, or gold leaf specifications..."
            value={commissionDesc}
            onChange={(e) => setCommissionDesc(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" size="md">
            Submit Commission Request
          </Button>
        </form>
      </Modal>

      {/* Craft Video Modal */}
      <Modal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} title={`Documentary: ${artisan.name}`}>
        <div style={{ padding: '1rem 0' }}>
          <img
            src={artisan.coverImage}
            alt="Craft Video Preview"
            style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}
          />
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            Watch Sthapathi {artisan.name} demonstrate {artisan.specialty} in the historic workshop of {artisan.district}.
          </p>
          <Button variant="primary" size="md" fullWidth onClick={() => setIsVideoOpen(false)}>
            Close Video Preview
          </Button>
        </div>
      </Modal>
    </div>
  );
};
