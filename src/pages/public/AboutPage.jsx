import React from 'react';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Badge } from '../../components/common/Badge/Badge';
import { Avatar } from '../../components/common/Avatar/Avatar';
import { Button } from '../../components/common/Button/Button';
import { SmartImage } from '../../components/common/SmartImage/SmartImage';
import { AnimatedCounter } from '../../components/common/AnimatedCounter/AnimatedCounter';
import { TEAM_MEMBERS } from '../../data/mockData';
import { ROUTES } from '../../config/constants';
import { HERITAGE_ASSETS } from '../../utils/imageHelpers';
import { HeartHandshake, ShieldCheck, Award, ArrowRight } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        <SectionHeader
          subtitle="Our Mission & Legacy"
          title="About GLIMMER"
          description="Connecting discerning patrons with master artisan families of Tamil Nadu through direct patronage and authentic provenance."
        />

        {/* Hero Dual Column Story */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--space-8)',
          alignItems: 'center',
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-8) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--color-border)',
          marginBottom: 'var(--space-16)',
        }}>
          <div>
            <Badge variant="gold" style={{ marginBottom: '1rem' }}>Our Origin Story</Badge>
            <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
              Sustaining Centuries of Sacred Artistry
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7', marginBottom: '1rem', fontSize: 'var(--font-sm)' }}>
              GLIMMER was founded to bridge the gap between discerning global collectors and master artisan lineage families in Thanjavur, Swamimalai, and Kanchipuram.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7', fontSize: 'var(--font-sm)' }}>
              For generations, traditional artisans produced royal court and temple masterworks under royal Nayak and Chola patronage. In the modern era, exploitative supply chains threatened to erase these sacred techniques. GLIMMER restores direct patronage, ensuring 85%+ of proceeds flow back to the artisan families.
            </p>
          </div>
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <SmartImage
              src={HERITAGE_ASSETS.THANJAVUR_PALACE_WORKSHOP}
              alt="Thanjavur Palace Guild Studio"
              style={{ width: '100%', height: '360px', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Core Impact Statistics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-16)',
        }}>
          {[
            { end: 85, suffix: '%+', label: 'Direct Patron Proceeds to Artisans' },
            { end: 45, suffix: '+', label: 'Master Lineage Families Supported' },
            { end: 100, suffix: '%', label: 'GI-Certified Authentic Provenance' },
            { end: 5, suffix: '', label: 'Generations of Preserved Craft' },
          ].map((item, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--color-bg-warm)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border-gold)',
              textAlign: 'center',
            }}>
              <span style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-4xl)', color: 'var(--color-primary-dark)', fontWeight: 'bold', display: 'block' }}>
                <AnimatedCounter end={item.end} suffix={item.suffix} />
              </span>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 'medium' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Meet the Curatorial Team */}
        <SectionHeader
          subtitle="Leadership & Curators"
          title="Meet the GLIMMER Team"
          description="Dedicated heritage advocates bridging traditional guilds with modern patronage."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-16)' }}>
          {TEAM_MEMBERS.map((member, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--color-surface)',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 'var(--space-3)',
            }}>
              <Avatar src={member.avatar} name={member.name} size="lg" />
              <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                {member.name}
              </h3>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-gold-dark)', fontWeight: 'bold' }}>
                {member.role}
              </span>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div style={{
          backgroundColor: 'var(--color-primary-dark)',
          color: 'var(--color-text-light)',
          padding: 'var(--space-12) var(--space-6)',
          borderRadius: 'var(--radius-xl)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-4)',
        }}>
          <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: 'var(--color-gold-light)' }}>
            Become a Patron of Living Heritage
          </h2>
          <p style={{ maxWidth: '560px', color: 'var(--color-border)', fontSize: 'var(--font-sm)', lineHeight: '1.6' }}>
            Support master artisan families in Tamil Nadu by acquiring museum-grade creations with verified GI-tag provenance.
          </p>
          <Button variant="secondary" size="lg" to={ROUTES.MARKETPLACE} rightIcon={<ArrowRight size={18} />}>
            Explore Full Marketplace Collection
          </Button>
        </div>
      </div>
    </div>
  );
};
