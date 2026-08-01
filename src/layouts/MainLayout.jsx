import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';
import { Navbar } from '../components/navigation/Navbar/Navbar';
import { BottomNav } from '../components/navigation/BottomNav/BottomNav';

export const MainLayout = () => {
  return (
    <div className={styles.layoutContainer}>
      <Navbar />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
      <BottomNav />
      <footer className={styles.footerPlaceholder}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', textAlign: 'center' }}>
          <p>© {new Date().getFullYear()} GLIMMER — Premium Tamil Nadu Artisan Marketplace & Storytelling</p>
        </div>
      </footer>
    </div>
  );
};
