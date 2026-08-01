import React from 'react';

export const SkeletonLoader = ({
  variant = 'text',
  width = '100%',
  height = '1rem',
  borderRadius,
  className = '',
  style = {},
}) => {
  const getRadius = () => {
    if (borderRadius) return borderRadius;
    if (variant === 'circle') return '50%';
    if (variant === 'card') return 'var(--radius-xl)';
    if (variant === 'image') return 'var(--radius-lg)';
    return 'var(--radius-sm)';
  };

  const getDimensions = () => {
    if (variant === 'card') return { width: width || '100%', height: height || '320px' };
    if (variant === 'image') return { width: width || '100%', height: height || '220px' };
    if (variant === 'circle') return { width: width || '48px', height: height || '48px' };
    return { width, height };
  };

  const { width: w, height: h } = getDimensions();

  return (
    <div
      className={className}
      style={{
        width: w,
        height: h,
        borderRadius: getRadius(),
        background: 'linear-gradient(90deg, var(--color-bg-warm) 25%, var(--color-surface-hover) 50%, var(--color-bg-warm) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite linear',
        ...style,
      }}
      aria-hidden="true"
    />
  );
};
