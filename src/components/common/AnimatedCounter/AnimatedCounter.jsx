import React, { useState, useEffect } from 'react';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';

export const AnimatedCounter = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1500,
  className = '',
  style = {},
}) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.2, triggerOnce: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isIntersecting) return;

    let startTime = null;
    const targetValue = typeof end === 'number' ? end : parseFloat(end) || 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setCount(Math.floor(easeProgress * targetValue));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(step);
  }, [isIntersecting, end, duration]);

  const formattedCount = count.toLocaleString('en-IN');

  return (
    <span ref={ref} className={className} style={{ display: 'inline-block', ...style }}>
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
};
