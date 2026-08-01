import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './BuyerLayout.module.css';

export const BuyerLayout = () => {
  return (
    <div className={styles.buyerContainer}>
      <main className={styles.buyerMain}>
        <Outlet />
      </main>
    </div>
  );
};
