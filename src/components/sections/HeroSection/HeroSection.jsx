import React, { useState } from 'react';
import styles from './HeroSection.module.css';
import { Button } from '../../common/Button/Button';
import { Badge } from '../../common/Badge/Badge';
import { SmartImage } from '../../common/SmartImage/SmartImage';
import { ROUTES } from '../../../config/constants';
import { HERITAGE_ASSETS } from '../../../utils/imageHelpers';
import { AnimatedCounter } from '../../common/AnimatedCounter/AnimatedCounter';
import { PRODUCTS } from '../../../data/mockData';
import { StoryDocumentaryModal } from '../../feedback/StoryDocumentaryModal/StoryDocumentaryModal';
import { BookOpen, Sparkles } from 'lucide-react';

export const HeroSection = () => {
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const thanjavurProduct = PRODUCTS[0]; // Thanjavur Saraswati 22k Gold Foil Painting

  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Badge variant="gold">GI-Certified Thanjavur Art & Sacred Handcrafts</Badge>
            </div>
            
            <h1 className={styles.title}>
              The Art of Thanjavur & Living Heritage
            </h1>
            
            <p className={styles.description}>
              Every masterpiece carries centuries of royal court lineage. Read the story, meet the master artisan, and understand the sacred process before acquiring direct from Tamil Nadu guilds.
            </p>
            
            <div className={styles.ctaGroup}>
              <Button
                variant="primary"
                size="lg"
                leftIcon={<BookOpen size={20} />}
                onClick={() => setIsHeroModalOpen(true)}
              >
                Read Thanjavur Heritage Story
              </Button>
              <Button
                variant="outline"
                size="lg"
                to={ROUTES.MARKETPLACE}
              >
                Explore Masterworks Collection
              </Button>
            </div>

            {/* Impact Metric Bar */}
            <div className={styles.metricsRow}>
              <div className={styles.metricItem}>
                <span className={styles.metricVal}>
                  <AnimatedCounter end={22} suffix="k" />
                </span>
                <span className={styles.metricLbl}>Unadulterated Gold Foil</span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricVal}>
                  <AnimatedCounter end={100} suffix="%" />
                </span>
                <span className={styles.metricLbl}>GI Tag Authenticity</span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricVal}>
                  <AnimatedCounter end={85} suffix="%+" />
                </span>
                <span className={styles.metricLbl}>Direct Patron Proceeds</span>
              </div>
            </div>
          </div>

          <div className={styles.heroVisualWrapper}>
            <div className={styles.visualCard}>
              <SmartImage
                src={HERITAGE_ASSETS.THANJAVUR_HERO_GOLD}
                alt="Master Artisan Painting Thanjavur 22k Gold Foil Artwork"
                className={styles.heroImage}
              />
              <div className={styles.visualOverlay}>
                <Badge variant="gold">Thanjavur Palace Guild</Badge>
                <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: '#FFFFFF', marginTop: '0.25rem' }}>
                  Master Hema • 4th Generation Heritage Artist
                </h3>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-border)', margin: '0.25rem 0 0.75rem' }}>
                  Burnishing 22-karat gold foil over relief limestone gesso on seasoned jackwood canvas.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Sparkles size={14} />}
                  onClick={() => setIsHeroModalOpen(true)}
                >
                  Watch Craft Process Story
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Flagship Story Modal */}
      <StoryDocumentaryModal
        product={thanjavurProduct}
        isOpen={isHeroModalOpen}
        onClose={() => setIsHeroModalOpen(false)}
      />
    </>
  );
};
