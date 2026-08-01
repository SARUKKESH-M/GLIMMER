import React from 'react';
import styles from './TextArea.module.css';

export const TextArea = ({ label, error, id, className = '', ...props }) => {
  const textareaId = id || `textarea_${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`${styles.fieldGroup} ${className}`}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea id={textareaId} className={styles.textarea} {...props} />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};
