import React from 'react';
import styles from './CraftTransparencySection.module.css';
import { SectionHeader } from '../SectionHeader/SectionHeader';
import { Badge } from '../../common/Badge/Badge';
import { Button } from '../../common/Button/Button';
import { AnimatedCounter } from '../../common/AnimatedCounter/AnimatedCounter';
import { ROUTES } from '../../../config/constants';
import { Hammer, Sparkles, Clock, Users, ShieldCheck, HeartHandshake, FileCheck, ArrowRight } from 'lucide-react';

export const CraftTransparencySection = () => {
  const pillars = [
    {
      step: 'Pillar 01',
      title: 'How the Craft is Made',
      icon: <Hammer size={24} />,
      desc: 'Each masterwork follows strict Shilpa Shastras canons — from jackwood board preparation and Kaveri riverbed clay molding to 22k gold leaf burnishing and lost-wax casting.',
    },
    {
      step: 'Pillar 02',
      title: 'Sacred Raw Materials Used',
      icon: <Sparkles size={24} />,
      desc: 'Unadulterated 22-karat gold foil leaf, Panchaloha five-metal alloy, unpolished Jaipur cabochon gemstones, natural gum paste, and unbleached cotton cloth.',
    },
    {
      step: 'Pillar 03',
      title: 'Time & Patience Required',
      icon: <Clock size={24} />,
      desc: 'Authentic heritage creations require 45 to 120 days of intensive handcrafting per piece. No industrial speed cuts or synthetic shortcuts are ever permitted.',
    },
    {
      step: 'Pillar 04',
      title: 'Multigenerational Artisan Lineage',
      icon: <Users size={24} />,
      desc: 'Created by 4th and 5th generation Sthapathis and master artists whose family guilds served the royal courts of Thanjavur and Swamimalai.',
    },
    {
      step: 'Pillar 05',
      title: 'GI Tag & Cultural Heritage',
      icon: <ShieldCheck size={24} />,
      desc: 'Officially certified under Geographical Indication (GI) tags of Tamil Nadu, safeguarding centuries of South Indian temple art traditions.',
    },
    {
      step: 'Pillar 06',
      title: 'Physical Provenance Certificate',
      icon: <FileCheck size={24} />,
      desc: 'Every acquisition includes an embossed physical Certificate of Provenance, personally signed by Master Sthapathi with official GI registration code.',
    },
  ];

  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          subtitle="Full Provenance & Cultural Guarantee"
          title="The 7 Pillars of Heritage Transparency"
          description="We believe true luxury is built on complete authenticity, sacred craftsmanship, and direct patron accountability."
        />

        <div className={styles.grid}>
          {pillars.map((item, idx) => (
            <div key={idx} className={`${styles.card} reveal-on-scroll is-visible`}>
              <div className={styles.iconBox}>{item.icon}</div>
              <span className={styles.stepTag}>{item.step}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Impact Metric Banner */}
        <div className={styles.impactBanner}>
          <div className={styles.impactText}>
            <Badge variant="gold">Patron Support Impact</Badge>
            <h2 className={styles.impactHeadline}>
              <AnimatedCounter end={85} suffix="%+" /> Direct Financial Proceeds to Artisan Guilds
            </h2>
            <p className={styles.impactDesc}>
              Unlike commercial intermediaries, 85%+ of your patronage investment flows directly to master artisan families in Thanjavur and Swamimalai, sustaining 42+ guild apprentice families.
            </p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            to={ROUTES.MARKETPLACE}
            rightIcon={<ArrowRight size={18} />}
          >
            Explore Authenticated Masterworks
          </Button>
        </div>
      </div>
    </section>
  );
};
