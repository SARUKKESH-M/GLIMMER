import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';
import { ROUTES } from '../../../config/constants';
import { useCart } from '../../../context/CartContext';
import { usePortal } from '../../../context/PortalContext';
import { ShoppingBag, Search, User } from 'lucide-react';
import { Button } from '../../common/Button/Button';

export const Navbar = () => {
  const { totalItemCount } = useCart();
  const { isArtisanPortal, togglePortal } = usePortal();
  const location = useLocation();

  return (
    <nav className={styles.nav}>
      <div className={`container ${styles.container}`}>
        <Link to={ROUTES.HOME} className={styles.brand}>
          GLIMMER<span className={styles.brandDot}>.</span>
        </Link>

        <div className={styles.links}>
          <Link to={ROUTES.TIMELINE} className={`${styles.link} ${location.pathname === ROUTES.TIMELINE ? styles.activeLink : ''}`}>
            Heritage Timeline
          </Link>
          <Link to={ROUTES.MARKETPLACE} className={`${styles.link} ${location.pathname === ROUTES.MARKETPLACE ? styles.activeLink : ''}`}>
            Marketplace
          </Link>
          <Link to={ROUTES.DISCOVER} className={`${styles.link} ${location.pathname === ROUTES.DISCOVER ? styles.activeLink : ''}`}>
            Discover
          </Link>
          <Link to={ROUTES.ABOUT} className={`${styles.link} ${location.pathname === ROUTES.ABOUT ? styles.activeLink : ''}`}>
            Our Story
          </Link>
        </div>

        <div className={styles.actions}>
          <Button variant="ghost" size="sm" onClick={togglePortal}>
            {isArtisanPortal ? 'Patron View' : 'Artisan Studio'}
          </Button>

          <Link to={ROUTES.MARKETPLACE} className={styles.badgeIcon} aria-label="Search">
            <Search size={20} />
          </Link>

          <Link to={ROUTES.CART} className={styles.badgeIcon} aria-label="Shopping Cart">
            <ShoppingBag size={20} />
            {totalItemCount > 0 && <span className={styles.badgeCount}>{totalItemCount}</span>}
          </Link>

          <Link to={ROUTES.BUYER_PROFILE} className={styles.badgeIcon} aria-label="Account">
            <User size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
};
