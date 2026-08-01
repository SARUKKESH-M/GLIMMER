import React from 'react';
import styles from './WhyChooseSection.module.css';
import { SectionHeader } from '../SectionHeader/SectionHeader';
import { Award, ShieldCheck, HeartHandshake } from 'lucide-react';

export const WhyChooseSection = () => {
  const pillars = [
    {
      icon: <Award size={24} />,
      title: 'Geographical Indication (GI) Verified',
      description: 'Every handicraft carries official government GI certification verifying authentic geographic origin and traditional technique.',
    },
    {
      icon: <HeartHandshake size={24} />,
      title: 'Direct Patronage Model',
      description: 'Elimination of middlemen ensures 85%+ of purchase proceeds flow directly to master artisan families in rural Tamil Nadu.',
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Heirloom Guarantee & Lineage Cards',
      description: 'Accompanied by physical certificates of authenticity detailing the master artist, craft hours, and lineage history.',
    },
  ];

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          subtitle="The Glimmer Standard"
          title="Why Conscious Patrons Choose Glimmer"
          description="Sustaining century-old craftsmanship through ethical, storytelling-driven commerce."
        />
        <div className={styles.grid}>
          {pillars.map((pillar, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.iconWrapper}>{pillar.icon}</div>
              <h3 className={styles.cardTitle}>{pillar.title}</h3>
              <p className={styles.cardDesc}>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
