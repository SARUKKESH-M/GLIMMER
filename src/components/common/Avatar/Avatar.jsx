import React from 'react';
import styles from './Avatar.module.css';

export const Avatar = ({ src, alt = 'Avatar', size = 'md', name = '' }) => {
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'G';

  return (
    <div className={`${styles.avatarContainer} ${styles[size]}`}>
      {src ? (
        <img src={src} alt={alt} className={styles.avatarImg} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};
