import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Button.module.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  fullWidth = false,
  leftIcon = null,
  rightIcon = null,
  onClick,
  to = null,
  type = 'button',
  className = '',
  ...props
}) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (isDisabled || isLoading) return;
    if (onClick) onClick(e);
    if (to) navigate(to);
  };

  const classNames = [
    styles.btn,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    isDisabled || isLoading ? styles.disabled : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classNames}
      onClick={handleClick}
      disabled={isDisabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className={styles.spinner} aria-label="Loading..." />
      ) : (
        <>
          {leftIcon && <span className={styles.iconSpan}>{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className={styles.iconSpan}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
