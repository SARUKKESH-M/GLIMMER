import React, { createContext, useContext, useState } from 'react';
import { PORTALS } from '../config/constants';

const PortalContext = createContext(null);

export const PortalProvider = ({ children }) => {
  const [activePortal, setActivePortal] = useState(PORTALS.BUYER);

  const switchPortal = (portal) => {
    if (portal && PORTALS[portal]) {
      setActivePortal(PORTALS[portal]);
    }
  };

  const togglePortal = () => {
    setActivePortal((prev) => (prev === PORTALS.BUYER ? PORTALS.ARTISAN : PORTALS.BUYER));
  };

  const value = {
    activePortal,
    switchPortal,
    togglePortal,
    isBuyerPortal: activePortal === PORTALS.BUYER,
    isArtisanPortal: activePortal === PORTALS.ARTISAN,
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
};

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
};
