import React, { useState } from 'react';
import styles from './NewsletterSection.module.css';
import { Button } from '../../common/Button/Button';
import { useNotification } from '../../../context/NotificationContext';

export const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const { addNotification } = useNotification();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    addNotification('Vanakkam! You are subscribed to Glimmer Heritage Documentaries.', 'success');
    setEmail('');
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Join the Patron Circle</h2>
        <p className={styles.desc}>
          Receive quarterly heritage journals, master artisan documentary previews, and private commissions access.
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address..."
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" variant="secondary" size="md">
            Subscribe Journal
          </Button>
        </form>
      </div>
    </section>
  );
};
