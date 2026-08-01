import React from 'react';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { ROUTES } from '../../config/constants';
import { HERITAGE_ASSETS } from '../../utils/imageHelpers';
import { Compass, MapPin, Sparkles, BookOpen, ArrowRight } from 'lucide-react';

export const DiscoverPage = () => {
  const districts = [
    {
      name: 'Thanjavur',
      craft: '22k Gold Leaf Paintings',
      desc: 'Royal Nayak & Maratha dynasty court paintings embellished with pure gold leaf and Jaipur gems.',
      image: HERITAGE_ASSETS.THANJAVUR_PAINTING,
    },
    {
      name: 'Swamimalai',
      craft: 'Chola Panchaloha Bronzes',
      desc: 'Ancient 16th-century lost-wax bronze casting technique using Kaveri riverbed silt molds.',
      image: HERITAGE_ASSETS.SWAMIMALAI_BRONZE,
    },
    {
      name: 'Kanchipuram',
      craft: 'Korvai Heavy Silk Sarees',
      desc: 'Double-weaver pit loom Korvai handloom weaving with silver-gilded pure gold zari.',
      image: HERITAGE_ASSETS.KANCHIPURAM_SILK,
    },
    {
      name: 'Karaikudi (Chettinad)',
      craft: 'Burma Teak Woodcarving',
      desc: 'Architectural wood chiseling inspired by 19th-century Chettinad palatial mansions.',
      image: HERITAGE_ASSETS.CHETTINAD_WOODEN_BOX,
    },
  ];

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container">
        <SectionHeader
          subtitle="Editorial Exploration"
          title="Discover Tamil Nadu Heritage"
          description="Journey across centuries of sacred craftsmanship, royal court patronage, and living traditions."
        />

        {/* Hero Interactive Feature */}
        <div style={{
          position: 'relative',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-xl)',
          marginBottom: 'var(--space-16)',
          height: '420px',
        }}>
          <img
            src={HERITAGE_ASSETS.THANJAVUR_HERO_GOLD}
            alt="Thanjavur Heritage Discovery"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 20%, rgba(15, 23, 42, 0.9) 100%)',
            padding: 'var(--space-8)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            color: '#FFFFFF',
          }}>
            <Badge variant="gold" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
              Living Archive
            </Badge>
            <h2 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: '#FFFFFF', marginBottom: '0.5rem' }}>
              The Royal Gold Leaf Tradition of Thanjavur
            </h2>
            <p style={{ maxWidth: '640px', color: 'var(--color-border)', fontSize: 'var(--font-sm)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              Uncover the history of how the 16th-century rulers of Thanjavur established royal artist guilds that continue to practice gold foil gilding today.
            </p>
            <div>
              <Button variant="secondary" size="md" to={ROUTES.MARKETPLACE} rightIcon={<ArrowRight size={16} />}>
                Explore Thanjavur Masterpieces
              </Button>
            </div>
          </div>
        </div>

        {/* Explore by Heritage District */}
        <SectionHeader
          subtitle="Geographical Clusters"
          title="Explore by Heritage District"
          description="Each region in Tamil Nadu holds centuries of distinct artistic specialization."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-16)' }}>
          {districts.map((d, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <img src={d.image} alt={d.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
                <span style={{ fontSize: 'var(--font-2xs)', fontWeight: 'bold', color: 'var(--color-gold-dark)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={12} /> {d.name} District
                </span>
                <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: 'var(--color-primary-dark)' }}>
                  {d.craft}
                </h3>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                  {d.desc}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 'var(--space-3)' }}>
                  <Button variant="outline" size="sm" fullWidth to={ROUTES.MARKETPLACE}>
                    Browse {d.name} Archive
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
