import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './ArtisanLayout.module.css';

export const ArtisanLayout = () => {
  return (
    <div className={styles.artisanContainer}>
      <main className={styles.artisanMain}>
        <Outlet />
      </main>
    </div>
  );
};
