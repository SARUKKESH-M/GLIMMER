import React, { useState, useEffect } from 'react';
import styles from './HeritageTimelinePage.module.css';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { SmartImage } from '../../components/common/SmartImage/SmartImage';
import { ROUTES } from '../../config/constants';
import { HERITAGE_ASSETS } from '../../utils/imageHelpers';
import { ChevronDown, ChevronUp, ArrowRight, Sparkles } from 'lucide-react';

export const HeritageTimelinePage = () => {
  const [expandedId, setExpandedId] = useState('chola');
  const [lineHeight, setLineHeight] = useState(0);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  useEffect(() => {
    const handleScroll = () => {
      const container = document.getElementById('timeline-container');
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const totalHeight = container.clientHeight;
      const visible = Math.min(totalHeight, Math.max(0, window.innerHeight / 2 - rect.top));
      const percentage = Math.min(100, Math.max(0, (visible / totalHeight) * 100));
      setLineHeight(percentage);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const timelineEntries = [
    {
      id: 'chola',
      year: '1200 AD',
      era: '🏛️ Chola Dynasty & Lost-Wax Bronze Guilds',
      portrait: HERITAGE_ASSETS.SWAMIMALAI_BRONZE,
      shortStory: 'Under Emperor Raja Raja Chola I, lost-wax bronze icon casting achieved divine canon in Swamimalai, guided strictly by Shilpa Shastras.',
      background: 'The Chola monarchs commissioned grand temple icons. Swamimalai bronze sculptors perfected Kaveri riverbed clay molding for casting Panchaloha five-metal sacred icons.',
      culturalImportance: 'Enshrined in South Indian temples, these bronzes represent divine dance and cosmic energy.',
      royalPatronage: 'Patronized by Chola royal courts with land grants to master Sthapathi guilds.',
    },
    {
      id: 'nayak',
      year: '1600 AD',
      era: '🎨 Nayak Dynasty & Gesso Embossing',
      portrait: HERITAGE_ASSETS.THANJAVUR_HERO_GOLD,
      shortStory: 'The Nayak Rulers of Thanjavur established royal court artisan guilds, introducing limestone gesso relief embossing and pure gold foil leaf gilding.',
      background: 'Court painters developed thick limestone gesso relief to sculpt 3D ornamentation before overlaying pure 22k gold foil leaf.',
      culturalImportance: 'Devotional panels created for royal temple altars in Thanjavur and Madurai.',
      royalPatronage: 'Nayak rulers provided jackwood timber and pure gold foil sheets directly to guild artists.',
    },
    {
      id: 'maratha',
      year: '1700 AD',
      era: '👑 Maratha Patronage & Gem Inlay',
      portrait: HERITAGE_ASSETS.THANJAVUR_PAINTING,
      shortStory: 'Raja Serfoji II refined Thanjavur gold gilding by incorporating unpolished Jaipur cabochon gemstones into gesso relief niches.',
      background: 'Maratha royal patronage elevated Thanjavur art into museum-grade court gifts presented to foreign diplomats.',
      culturalImportance: 'Represented divine luxury and spiritual prosperity in Maratha royal court halls.',
      royalPatronage: 'Raja Serfoji II established formal royal academies for gilding and silk weaving.',
    },
    {
      id: 'workshop',
      year: '1900 AD',
      era: '🪵 Family Guild Workshops',
      portrait: HERITAGE_ASSETS.THANJAVUR_PALACE_WORKSHOP,
      shortStory: 'Craft lineages transitioned from royal court guilds to ancestral family workshops in Thanjavur, Swamimalai, and Kanchipuram.',
      background: 'Master craftsmen preserved sacred formulas within family oral traditions, hand-crafting tools passed across four generations.',
      culturalImportance: 'Sustained traditional Tamil Nadu handcrafts through centuries of industrial shifts.',
      royalPatronage: 'Local community patronage sustained master weaver and Sthapathi families.',
    },
    {
      id: 'sharu',
      year: 'Living Heritage Sthapathi',
      era: '👨 Master Sharu — Founder & Heritage Curator',
      portrait: HERITAGE_ASSETS.ARTISAN_SHARU,
      shortStory: '5th generation Master Sthapathi preserving ancient lost-wax Panchaloha casting and Burma teak chiseling along the Kaveri riverbank in Swamimalai.',
      background: 'Learned bronze sculpting at age 10 under his grandfather inside his Swamimalai workshop. Dedicated to direct patron connectivity and raw material preservation.',
      culturalImportance: 'Custody of sacred iconographic proportions codified in ancient Tamil texts.',
      royalPatronage: 'Founder of GLIMMER, connecting global art patrons directly to Tamil Nadu artisan guilds.',
    },
    {
      id: 'hema',
      year: 'Living Heritage Master',
      era: '👩 Master Hema — Master Thanjavur Artist & Weaver',
      portrait: HERITAGE_ASSETS.ARTISAN_HEMA,
      shortStory: '4th generation master artist creating museum-grade 22k gold leaf devotional panels and Korvai silk weaving in the Thanjavur Palace precinct.',
      background: 'Hand-burnishes pure 22-karat gold foil over relief limestone gesso. Her works adorn sacred altars worldwide.',
      culturalImportance: 'Preserving unadulterated gold gilding techniques that retain their lustre across centuries.',
      royalPatronage: 'Recipient of the State Shilp Guru Award for Thanjavur Art Preservation.',
    },
  ];

  return (
    <div className={styles.page}>
      <div className="container">
        <SectionHeader
          subtitle="Museum-Style Historical Exploration"
          title="The Heritage Timeline of Tamil Nadu"
          description="Travel through eight centuries of royal court patronage, sacred guild lineage, and living craftsmanship."
        />

        <div id="timeline-container" className={styles.timelineWrapper}>
          {/* Continuous Temple Gold Vertical Line with progressive fill */}
          <div className={styles.timelineLine}>
            <div
              className={styles.timelineLineProgress}
              style={{ height: `${lineHeight}%` }}
            />
          </div>

          {timelineEntries.map((entry, idx) => {
            const isExpanded = expandedId === entry.id;
            return (
              <div key={entry.id} className={`${styles.timelineItem} reveal-on-scroll is-visible`}>
                {/* Glowing Temple Gold Timeline Dot */}
                <div
                  className={`${styles.timelineDot} ${isExpanded ? styles.activeDot : ''}`}
                  onClick={() => toggleExpand(entry.id)}
                  title="Click to view era narrative"
                />

                {/* Luxury Museum Card */}
                <div className={`${styles.card} ${isExpanded ? styles.activeCard : ''}`}>
                  <div className={styles.cardHeader}>
                    {/* Portrait Style */}
                    <div className={styles.portraitWrapper}>
                      <SmartImage src={entry.portrait} alt={entry.era} className={styles.portraitImage} />
                    </div>

                    <div className={styles.metaBox}>
                      <span className={styles.yearTag}>{entry.year}</span>
                      <h3 className={styles.eraTitle}>{entry.era}</h3>
                    </div>
                  </div>

                  {/* Short Story */}
                  <p className={styles.shortStory}>{entry.shortStory}</p>

                  <button
                    className={styles.readMoreBtn}
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? (
                      <>Collapse Details <ChevronUp size={14} /></>
                    ) : (
                      <>Read Historical Narrative → <ChevronDown size={14} /></>
                    )}
                  </button>

                  {/* Expandable Details Accordion */}
                  {isExpanded && (
                    <div className={styles.expandableDetails}>
                      <div>
                        <strong className={styles.detailHeading}>Historical Background:</strong>
                        <p className={styles.detailText}>{entry.background}</p>
                      </div>
                      <div>
                        <strong className={styles.detailHeading}>Cultural Importance:</strong>
                        <p className={styles.detailText}>{entry.culturalImportance}</p>
                      </div>
                      <div>
                        <strong className={styles.detailHeading}>Royal Patronage & Legacy:</strong>
                        <p className={styles.detailText}>{entry.royalPatronage}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final Living Heritage Section */}
        <div className={styles.finalSection}>
          <Badge variant="gold">Living Tradition</Badge>
          <h2 className={styles.finalTitle}>You are now part of this living heritage.</h2>
          <p className={styles.finalSubtitle}>
            Every acquisition directly sustains Master Sharu and Master Hema, preserving centuries of sacred royal court craftsmanship in Tamil Nadu.
          </p>
          <Button
            variant="secondary"
            size="lg"
            to={ROUTES.MARKETPLACE}
            rightIcon={<ArrowRight size={18} />}
          >
            Become a Patron
          </Button>
        </div>
      </div>
    </div>
  );
};
