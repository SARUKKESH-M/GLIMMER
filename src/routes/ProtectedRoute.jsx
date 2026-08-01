import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../config/constants';

export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        fontFamily: 'var(--font-family-body)',
        color: 'var(--color-primary-dark)'
      }}>
        Authenticating Patron Session...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // If role mismatch (e.g. buyer attempting to view artisan portal), redirect to home or buyer dashboard
    return <Navigate to={user.role === 'ARTISAN' ? ROUTES.ARTISAN_DASHBOARD : ROUTES.BUYER_DASHBOARD} replace />;
  }

  return children;
};
