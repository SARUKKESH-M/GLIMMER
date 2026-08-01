import React, { useState } from 'react';
import styles from './HeritageMapSection.module.css';
import { SectionHeader } from '../SectionHeader/SectionHeader';
import { Badge } from '../../common/Badge/Badge';
import { Button } from '../../common/Button/Button';
import { MapPin, Compass, ArrowRight } from 'lucide-react';
import { ROUTES } from '../../../config/constants';

export const HeritageMapSection = () => {
  const clusters = [
    {
      id: 'thanjavur',
      district: 'Thanjavur',
      craft: '22k Gold Foil Painting',
      artisan: 'Hema',
      desc: '16th-century Nayak-Maratha royal court painting guild using unadulterated 22k gold leaf on jackwood canvas.',
    },
    {
      id: 'swamimalai',
      district: 'Swamimalai',
      craft: 'Chola Panchaloha Bronzes',
      artisan: 'Sharu',
      desc: 'Sacred Shilpa Shastra lost-wax bronze casting using Kaveri riverbed clay silt molds.',
    },
    {
      id: 'kanchipuram',
      district: 'Kanchipuram',
      craft: 'Korvai Heavy Silk',
      artisan: 'Hema',
      desc: 'Double-weaver pit loom Korvai handloom weaving with pure gold zari temple gopuram borders.',
    },
    {
      id: 'chettinad',
      district: 'Karaikudi (Chettinad)',
      craft: 'Burma Teak Woodcarving',
      artisan: 'Sharu',
      desc: 'Architectural teakwood chiseling inspired by 19th-century Chettinad palatial mansions.',
    },
  ];

  const [activeCluster, setActiveCluster] = useState(clusters[0]);

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          subtitle="Interactive Heritage Cartography"
          title="Living Craft Clusters of Tamil Nadu"
          description="Click any heritage district to explore its centuries-old royal guild history and master artisans."
        />

        <div className={styles.mapContainer}>
          <div className={styles.mapBox}>
            {clusters.map((c) => {
              const active = activeCluster.id === c.id;
              return (
                <div
                  key={c.id}
                  className={`${styles.pinCard} ${active ? styles.activePin : ''}`}
                  onClick={() => setActiveCluster(c)}
                >
                  <span style={{ fontSize: 'var(--font-2xs)', color: 'var(--color-gold-dark)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={12} /> {c.district}
                  </span>
                  <h3 className={styles.pinTitle}>{c.craft}</h3>
                  <span className={styles.pinCraft}>Master: {c.artisan}</span>
                </div>
              );
            })}
          </div>

          {/* Active Cluster Details Box */}
          <div style={{
            backgroundColor: 'var(--color-surface)',
            padding: 'var(--space-6)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--color-border-gold)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-3)',
          }}>
            <Badge variant="gold">{activeCluster.district} Cluster</Badge>
            <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-2xl)', color: 'var(--color-primary-dark)' }}>
              {activeCluster.craft}
            </h3>
            <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
              Master Artisan: {activeCluster.artisan}
            </span>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
              {activeCluster.desc}
            </p>
            <div style={{ marginTop: 'var(--space-4)' }}>
              <Button variant="primary" size="md" to={ROUTES.MARKETPLACE} rightIcon={<ArrowRight size={16} />}>
                Explore {activeCluster.district} Collection
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
