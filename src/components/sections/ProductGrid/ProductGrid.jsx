import React from 'react';
import styles from './ProductGrid.module.css';
import { ProductCard } from '../../cards/ProductCard/ProductCard';
import { EmptyState } from '../../feedback/EmptyState/EmptyState';

export const ProductGrid = ({ products = [] }) => {
  if (products.length === 0) {
    return <EmptyState title="No Crafts Found" description="There are no items matching the selected filters." />;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
