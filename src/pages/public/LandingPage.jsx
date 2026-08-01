import React from 'react';
import { HeroSection } from '../../components/sections/HeroSection/HeroSection';
import { HeritageMapSection } from '../../components/sections/HeritageMapSection/HeritageMapSection';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { CraftTransparencySection } from '../../components/sections/CraftTransparencySection/CraftTransparencySection';
import { ProductGrid } from '../../components/sections/ProductGrid/ProductGrid';
import { ArtisanCard } from '../../components/cards/ArtisanCard/ArtisanCard';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { PRODUCTS, ARTISANS } from '../../data/mockData';
import { ROUTES } from '../../config/constants';
import { HERITAGE_ASSETS } from '../../utils/imageHelpers';
import { ShieldCheck, HeartHandshake, Award, Sparkles, ArrowRight } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div>
      {/* 1. Vision 2.0 Hero Section */}
      <HeroSection />

      {/* 2. Interactive Heritage Map Section */}
      <HeritageMapSection />

      {/* 3. Flagship 6 Masterworks Collection */}
      <section style={{ padding: 'var(--space-16) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
        <div className="container">
          <SectionHeader
            subtitle="Curated Heritage Archives"
            title="Flagship Tamil Nadu Masterworks"
            description="Click any masterwork to immerse yourself in its 7-chapter documentary story before deciding to purchase."
          />
          <ProductGrid products={PRODUCTS} />
        </div>
      </section>

      {/* 4. Permanent Master Artisans Section (Sharu & Hema) */}
      <section style={{ padding: 'var(--space-16) var(--space-4)', backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <SectionHeader
            subtitle="Master Artisans of the Guild"
            title="Meet the Heritage Keepers"
            description="Preserving centuries-old royal court techniques and passing sacred knowledge across generations."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-8)' }}>
            {ARTISANS.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. 7 Pillars of Heritage Transparency Section */}
      <CraftTransparencySection />

      {/* 5. Provenance & Direct Patronage Charter */}
      <section style={{ padding: 'var(--space-16) var(--space-4)', backgroundColor: 'var(--color-primary-dark)', color: 'var(--color-text-light)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <Badge variant="gold" style={{ marginBottom: '1rem' }}>Our Authenticity Charter</Badge>
          <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: 'var(--color-gold-light)', marginBottom: '1rem' }}>
            Why Patronage on GLIMMER is Unique
          </h2>
          <p style={{ maxWidth: '640px', margin: '0 auto var(--space-12)', color: 'var(--color-border)', fontSize: 'var(--font-base)', lineHeight: '1.7' }}>
            We eliminate commercial middlemen. Every transaction directly funds the master artisan family and comes with a physical Certificate of Provenance signed by Sthapathi Master Sharu or Master Hema.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)' }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <ShieldCheck size={36} style={{ color: 'var(--color-gold)', marginBottom: '0.75rem' }} />
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                100% GI-Cert Verified
              </h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-border)' }}>
                Government Geographical Indication tag numbers registered directly to Tamil Nadu artisan guilds.
              </p>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <HeartHandshake size={36} style={{ color: 'var(--color-gold)', marginBottom: '0.75rem' }} />
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                85%+ Direct Proceeds
              </h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-border)' }}>
                Fair patronage pricing that funds guild apprenticeships and raw material preservation.
              </p>
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
              <Award size={36} style={{ color: 'var(--color-gold)', marginBottom: '0.75rem' }} />
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                Signed Certificate
              </h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-border)' }}>
                Physical certificate shipped with every order detailing crafting hours and master signature.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 'var(--space-12)' }}>
            <Button variant="secondary" size="lg" to={ROUTES.MARKETPLACE} rightIcon={<ArrowRight size={18} />}>
              Explore Full Marketplace Archives
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
