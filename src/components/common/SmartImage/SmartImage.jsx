import React, { useState, useEffect } from 'react';
import { HERITAGE_ASSETS, getImageUrl } from '../../../utils/imageHelpers';

export const SmartImage = ({
  src,
  alt,
  fallback = HERITAGE_ASSETS.THANJAVUR_HERO_GOLD,
  className = '',
  style = {},
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(() => getImageUrl(src, fallback));
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(getImageUrl(src, fallback));
    setHasError(false);
  }, [src, fallback]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallback);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt || 'Tamil Nadu Living Heritage Craftsmanship'}
      onError={handleError}
      loading="lazy"
      className={className}
      style={{
        objectFit: 'cover',
        ...style,
      }}
      {...props}
    />
  );
};
