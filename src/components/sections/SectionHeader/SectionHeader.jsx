import React from 'react';
import styles from './SectionHeader.module.css';

export const SectionHeader = ({ subtitle, title, description, align = 'center', className = '' }) => {
  return (
    <div className={`${styles.header} ${styles[align]} ${className}`}>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};
