import React from 'react';
import { ErrorLayout } from '../layouts/ErrorLayout';

export const NotFoundPage = () => {
  return <ErrorLayout title="Page Not Found" message="The requested heritage page does not exist." />;
};
