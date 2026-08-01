import React from 'react';
import styles from './ArtisanCard.module.css';
import { Avatar } from '../../common/Avatar/Avatar';
import { Button } from '../../common/Button/Button';
import { SmartImage } from '../../common/SmartImage/SmartImage';
import { ROUTES } from '../../../config/constants';
import { ArrowRight } from 'lucide-react';

export const ArtisanCard = ({ artisan }) => {
  return (
    <div className={styles.card}>
      <SmartImage src={artisan.coverImage} alt={artisan.name} className={styles.cover} />
      <div className={styles.body}>
        <div className={styles.avatarWrapper}>
          <Avatar src={artisan.avatar} name={artisan.name} size="lg" />
        </div>
        <h3 className={styles.name}>{artisan.name}</h3>
        <span className={styles.title}>{artisan.title} • {artisan.generation}</span>
        <span className={styles.district}>{artisan.district}</span>
        <p className={styles.bio}>{artisan.bio}</p>
        <div className={styles.actionBtn}>
          <Button
            variant="outline"
            size="sm"
            fullWidth
            to={ROUTES.ARTISAN_PROFILE.replace(':id', artisan.id)}
            rightIcon={<ArrowRight size={14} />}
          >
            View Living Heritage
          </Button>
        </div>
      </div>
    </div>
  );
};
