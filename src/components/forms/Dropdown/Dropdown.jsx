import React from 'react';
import styles from './Dropdown.module.css';

export const Dropdown = ({ label, options = [], error, className = '', id, ...props }) => {
  const selectId = id || `select_${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`${styles.fieldGroup} ${className}`}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <select id={selectId} className={styles.select} {...props}>
        {options.map((opt) => (
          <option key={opt.value || opt.id} value={opt.value || opt.id}>
            {opt.label || opt.name}
          </option>
        ))}
      </select>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};
