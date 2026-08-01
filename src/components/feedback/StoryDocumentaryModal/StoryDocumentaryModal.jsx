import React, { useState, useEffect, useRef } from 'react';
import styles from './StoryDocumentaryModal.module.css';
import { Badge } from '../../common/Badge/Badge';
import { PriceLabel } from '../../common/PriceLabel/PriceLabel';
import { Button } from '../../common/Button/Button';
import { Avatar } from '../../common/Avatar/Avatar';
import { SmartImage } from '../../common/SmartImage/SmartImage';
import { useCart } from '../../../context/CartContext';
import { useUser } from '../../../context/UserContext';
import { useNotification } from '../../../context/NotificationContext';
import { X, ShoppingBag, Heart, ShieldCheck } from 'lucide-react';

export const StoryDocumentaryModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useUser();
  const { addNotification } = useNotification();

  const modalContentRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(1);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    const totalScrollable = scrollHeight - clientHeight;
    if (totalScrollable > 0) {
      const progress = Math.min(100, Math.max(0, (scrollTop / totalScrollable) * 100));
      setScrollProgress(progress);

      // Estimate active chapter based on scroll percentage
      if (progress < 15) setActiveChapter(1);
      else if (progress < 30) setActiveChapter(2);
      else if (progress < 45) setActiveChapter(3);
      else if (progress < 60) setActiveChapter(4);
      else if (progress < 75) setActiveChapter(5);
      else if (progress < 90) setActiveChapter(6);
      else setActiveChapter(7);
    }
  };

  const scrollToChapter = (chapterNum) => {
    const elem = document.getElementById(`modal-chapter-${chapterNum}`);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!isOpen || !product) return null;

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    addNotification(`Added "${product.title}" to your patronage collection.`, 'success');
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} ref={modalContentRef} onScroll={handleScroll} onClick={(e) => e.stopPropagation()}>
        
        {/* Sticky Chapter Reading Progress Header Bar */}
        <div style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: 'var(--color-primary-dark)',
          color: '#FFFFFF',
          zIndex: 120,
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.5rem 1rem',
            fontSize: 'var(--font-xs)',
          }}>
            <span style={{ color: 'var(--color-gold-light)', fontWeight: 'bold' }}>
              Documentary Chapter {activeChapter} of 7 • {Math.round(scrollProgress)}% Read
            </span>
            <div style={{ display: 'flex', gap: '0.25rem', overflowX: 'auto' }}>
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <button
                  key={num}
                  onClick={() => scrollToChapter(num)}
                  style={{
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-xs)',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    backgroundColor: activeChapter === num ? 'var(--color-gold)' : 'rgba(255,255,255,0.15)',
                    color: activeChapter === num ? 'var(--color-primary-dark)' : '#FFFFFF',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Ch {num}
                </button>
              ))}
            </div>
          </div>
          {/* Progress fill bar */}
          <div style={{ width: '100%', height: '3px', backgroundColor: 'rgba(255,255,255,0.2)' }}>
            <div style={{ width: `${scrollProgress}%`, height: '100%', backgroundColor: 'var(--color-gold)', transition: 'width 100ms ease-out' }} />
          </div>
        </div>

        <button className={styles.closeButton} onClick={onClose} aria-label="Close documentary">
          <X size={20} />
        </button>

        {/* Header Hero Banner */}
        <div className={styles.headerBanner}>
          <SmartImage src={product.image} alt={product.title} className={styles.headerImage} />
          <div className={styles.headerOverlay}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Badge variant="gold">{product.giCertificateNo}</Badge>
              <Badge variant="primary">{product.disciplineLabel}</Badge>
            </div>
            <h1 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-3xl)', color: '#FFFFFF' }}>
              {product.title}
            </h1>
            <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-gold-light)' }}>
              Master Artisan: {product.artisanName} • {product.district}, {product.village || 'Tamil Nadu'} • {product.generationNumber || '4th Generation'}
            </span>
          </div>
        </div>

        {/* 7 Documentary Chapters Body */}
        <div className={styles.storyBody}>
          
          {/* Chapter 1: Origin */}
          <div id="modal-chapter-1" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 01</span>
            <h2 className={styles.chapterTitle}>{product.chapter1_origin?.title || 'Origin & Royal History'}</h2>
            <p className={styles.chapterContent}>{product.chapter1_origin?.content}</p>
          </div>

          {/* Chapter 2: The Artisan */}
          <div id="modal-chapter-2" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 02</span>
            <h2 className={styles.chapterTitle}>Meet Master {product.chapter2_artisan?.name || product.artisanName}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', margin: 'var(--space-2) 0' }}>
              <Avatar
                src={product.artisanName === 'Hema' ? 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80' : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'}
                name={product.artisanName}
                size="lg"
              />
              <div>
                <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-base)' }}>
                  {product.artisanName} ({product.chapter2_artisan?.role || 'Master Artisan'})
                </strong>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>
                  {product.yearsExperience || '28 Years'} • {product.district}
                </span>
              </div>
            </div>
            <p className={styles.chapterContent}>{product.chapter2_artisan?.content}</p>
          </div>

          {/* Chapter 3: Materials */}
          <div id="modal-chapter-3" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 03</span>
            <h2 className={styles.chapterTitle}>Sacred Raw Materials</h2>
            <div className={styles.materialsGrid}>
              {product.chapter3_materials?.map((mat, i) => (
                <div key={i} className={styles.materialCard}>
                  <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-sm)', marginBottom: '0.25rem' }}>
                    {mat.name}
                  </strong>
                  <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                    {mat.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 4: Making Process */}
          <div id="modal-chapter-4" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 04</span>
            <h2 className={styles.chapterTitle}>Day-by-Day Handcrafting Timeline</h2>
            <div className={styles.timelineGrid}>
              {product.chapter4_process?.map((proc, i) => (
                <div key={i} className={styles.timelineCard}>
                  <span style={{ fontSize: 'var(--font-2xs)', fontWeight: 'bold', color: 'var(--color-gold-dark)', display: 'block' }}>
                    {proc.day}
                  </span>
                  <strong style={{ display: 'block', color: 'var(--color-primary-dark)', fontSize: 'var(--font-xs)', margin: '0.25rem 0' }}>
                    {proc.step}
                  </strong>
                  <p style={{ fontSize: 'var(--font-2xs)', color: 'var(--color-text-secondary)', lineHeight: '1.4' }}>
                    {proc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 5: Time Required */}
          <div id="modal-chapter-5" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 05</span>
            <h2 className={styles.chapterTitle}>Patience & Time Required ({product.craftTime})</h2>
            <p className={styles.chapterContent}>{product.chapter5_time}</p>
          </div>

          {/* Chapter 6: Cultural Meaning */}
          <div id="modal-chapter-6" className={styles.chapterBlock}>
            <span className={styles.chapterNumber}>Chapter 06</span>
            <h2 className={styles.chapterTitle}>Cultural & Spiritual Symbolism</h2>
            <p className={styles.chapterContent}>{product.chapter6_meaning}</p>
          </div>

          {/* Chapter 7: Certificate */}
          <div id="modal-chapter-7" className={styles.chapterBlock} style={{ border: '1px solid var(--color-border-gold)', backgroundColor: 'var(--color-bg-warm)' }}>
            <span className={styles.chapterNumber}>Chapter 07</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <ShieldCheck size={28} style={{ color: 'var(--color-gold-dark)' }} />
              <div>
                <h2 className={styles.chapterTitle} style={{ fontSize: 'var(--font-lg)' }}>
                  GI Provenance & Signed Certificate
                </h2>
                <p className={styles.chapterContent}>{product.chapter7_certificate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Purchase Bar - Appears ONLY AFTER the story */}
        <div className={styles.bottomPurchaseBar}>
          <div>
            <span style={{ fontSize: 'var(--font-2xs)', color: 'var(--color-text-muted)', display: 'block' }}>
              Direct Patronage Investment
            </span>
            <PriceLabel amount={product.price} size="lg" />
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button
              variant={wishlisted ? 'secondary' : 'outline'}
              size="md"
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
            </Button>
            <Button
              variant="primary"
              size="lg"
              leftIcon={<ShoppingBag size={20} />}
              onClick={handleAddToCart}
            >
              Acquire Masterwork
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
