import React from 'react';
import styles from './TextInput.module.css';

export const TextInput = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconClick,
  id,
  type = 'text',
  className = '',
  ...props
}) => {
  const inputId = id || `input_${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`${styles.fieldGroup} ${className}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {leftIcon && <span className={styles.iconLeft}>{leftIcon}</span>}
        <input
          id={inputId}
          type={type}
          className={`${styles.input} ${error ? styles.errorInput : ''} ${
            leftIcon ? styles.hasLeftIcon : ''
          } ${rightIcon ? styles.hasRightIcon : ''}`}
          {...props}
        />
        {rightIcon && (
          <span className={styles.iconRight} onClick={onRightIconClick}>
            {rightIcon}
          </span>
        )}
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};
