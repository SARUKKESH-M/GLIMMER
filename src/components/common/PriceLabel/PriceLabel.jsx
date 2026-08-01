import React from 'react';
import styles from './PriceLabel.module.css';
import { formatCurrency } from '../../../utils/formatters';

export const PriceLabel = ({ amount, size = 'md', className = '' }) => {
  return (
    <div className={`${styles.priceContainer} ${className}`}>
      <span className={`${styles.price} ${styles[size]}`}>{formatCurrency(amount)}</span>
    </div>
  );
};
