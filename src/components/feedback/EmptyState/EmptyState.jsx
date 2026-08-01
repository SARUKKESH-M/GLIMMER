import React from 'react';
import styles from './EmptyState.module.css';
import { PackageOpen } from 'lucide-react';
import { Button } from '../../common/Button/Button';

export const EmptyState = ({ title = 'No Heritage Items Found', description = 'There are no active items in this view.', actionLabel, onAction }) => {
  return (
    <div className={styles.container}>
      <PackageOpen size={48} className={styles.icon} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
