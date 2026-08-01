import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useUser } from '../../context/UserContext';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Avatar } from '../../components/common/Avatar/Avatar';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { ProductGrid } from '../../components/sections/ProductGrid/ProductGrid';
import { CURRENT_PATRON, PRODUCTS } from '../../data/mockData';
import { ShieldCheck, LogOut, User, MapPin, Heart, Award } from 'lucide-react';

export const BuyerProfilePage = () => {
  const { user, logout } = useAuth();
  const { wishlist } = useUser();

  const [activeTab, setActiveTab] = useState('account'); // account | wishlist | certificates
  const patron = user || CURRENT_PATRON;

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        
        {/* Profile Card Header */}
        <div style={{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          padding: 'var(--space-6)',
          boxShadow: 'var(--shadow-md)',
          marginBottom: 'var(--space-8)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <Avatar src={patron.avatar} name={patron.name} size="lg" />
            <div>
              <Badge variant="gold">Patron / Collector</Badge>
              <h1 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>
                {patron.name}
              </h1>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                {patron.email} • {patron.city || 'Chennai'}, {patron.state || 'Tamil Nadu'}
              </span>
            </div>
          </div>

          <Button variant="outline" size="md" leftIcon={<LogOut size={16} />} onClick={logout}>
            Sign Out
          </Button>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border)', marginBottom: 'var(--space-8)' }}>
          {[
            { id: 'account', label: 'Account Details', icon: <User size={16} /> },
            { id: 'wishlist', label: `Saved Wishlist (${wishlist.length || 5})`, icon: <Heart size={16} /> },
            { id: 'certificates', label: 'Provenance Certificates', icon: <ShieldCheck size={16} /> },
          ].map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  fontSize: 'var(--font-sm)',
                  fontWeight: active ? 'bold' : 'medium',
                  color: active ? 'var(--color-primary-dark)' : 'var(--color-text-muted)',
                  borderBottom: active ? '2px solid var(--color-primary-dark)' : '2px solid transparent',
                  background: 'none',
                  borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                  cursor: 'pointer',
                }}
              >
                {t.icon} {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'account' && (
          <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)' }}>
            <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
              Personal Details
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
              <TextInput label="Full Name" defaultValue={patron.name} />
              <TextInput label="Email Address" defaultValue={patron.email} readOnly />
              <TextInput label="City" defaultValue={patron.city || 'Chennai'} />
              <TextInput label="State" defaultValue="Tamil Nadu" readOnly />
            </div>
            <div style={{ marginTop: 'var(--space-6)' }}>
              <Button variant="primary" size="md">Save Profile Updates</Button>
            </div>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            <SectionHeader
              subtitle="Saved Masterworks"
              title="Your Wishlist"
              description="GI-certified pieces saved for future patronage."
            />
            <ProductGrid products={wishlist.length > 0 ? wishlist : PRODUCTS.slice(0, 3)} />
          </div>
        )}

        {activeTab === 'certificates' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { id: 'CERT-8492', craft: 'Thanjavur Royal Saraswati 22k Gold Painting', artisan: 'Hema', date: 'Oct 14, 2026', gi: 'GI-TN-PT-002' },
              { id: 'CERT-3921', craft: 'Swamimalai Panchaloha Nataraja Bronze', artisan: 'Kavin', date: 'Aug 02, 2026', gi: 'GI-TN-BR-004' },
            ].map((cert) => (
              <div key={cert.id} style={{
                backgroundColor: 'var(--color-surface)',
                padding: 'var(--space-4) var(--space-6)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                  <ShieldCheck size={32} style={{ color: 'var(--color-gold-dark)' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-base)' }}>{cert.craft}</strong>
                    <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                      Certificate #{cert.id} • Master {cert.artisan} • Issued {cert.date}
                    </span>
                  </div>
                </div>
                <Badge variant="gold">{cert.gi}</Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
