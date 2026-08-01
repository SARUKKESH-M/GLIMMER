import React from 'react';
import styles from './DashboardCard.module.css';

export const DashboardCard = ({ label, value, trend, icon }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {icon && <span style={{ color: 'var(--color-primary-light)' }}>{icon}</span>}
      </div>
      <div className={styles.value}>{value}</div>
      {trend && <span className={styles.trendBadge}>{trend}</span>}
    </div>
  );
};
