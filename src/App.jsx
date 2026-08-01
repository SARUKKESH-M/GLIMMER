import React from 'react';
import { BrowserRouter } from 'react-router-dom';

// Global Styles
import './styles/global.css';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';
import { NotificationProvider } from './context/NotificationContext';
import { PortalProvider } from './context/PortalContext';

// Application Routes
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UserProvider>
          <NotificationProvider>
            <CartProvider>
              <PortalProvider>
                <AppRoutes />
              </PortalProvider>
            </CartProvider>
          </NotificationProvider>
        </UserProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
