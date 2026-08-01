import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ErrorLayout.module.css';
import { ROUTES } from '../config/constants';

export const ErrorLayout = ({ title = 'Page Not Found', message = 'The heritage page you are seeking could not be found.' }) => {
  return (
    <div className={styles.errorContainer}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>{message}</p>
      <Link to={ROUTES.HOME} style={{
        backgroundColor: 'var(--color-primary)',
        color: '#FFFFFF',
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        fontWeight: 'var(--font-weight-medium)'
      }}>
        Return to Glimmer Home
      </Link>
    </div>
  );
};
