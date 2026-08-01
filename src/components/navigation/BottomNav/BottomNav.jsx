import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './BottomNav.module.css';
import { ROUTES } from '../../../config/constants';
import { Home, Clock, Store, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../../context/CartContext';

export const BottomNav = () => {
  const location = useLocation();
  const { totalItemCount } = useCart();

  const items = [
    { label: 'Home', path: ROUTES.HOME, icon: <Home size={20} /> },
    { label: 'Timeline', path: ROUTES.TIMELINE, icon: <Clock size={20} /> },
    { label: 'Marketplace', path: ROUTES.MARKETPLACE, icon: <Store size={20} /> },
    { label: 'Cart', path: ROUTES.CART, icon: <ShoppingBag size={20} />, badge: totalItemCount },
    { label: 'Profile', path: ROUTES.BUYER_DASHBOARD, icon: <User size={20} /> },
  ];

  return (
    <nav className={styles.bottomNav}>
      <div className={styles.container}>
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`${styles.item} ${isActive ? styles.activeItem : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge > 0 && <span className={styles.badge}>{item.badge}</span>}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
