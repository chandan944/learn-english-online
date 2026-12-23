import React, { createContext, useContext, useMemo } from 'react';
import type { AppServices } from '../core/repositories/contracts';
import { createAppServices } from '../services/createServices';

const ServicesContext = createContext<AppServices | null>(null);

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const services = useMemo(() => createAppServices(), []);
  return (
    <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>
  );
};

export const useServices = (): AppServices => {
  const ctx = useContext(ServicesContext);
  if (!ctx) {
    throw new Error('useServices must be used inside AppProviders');
  }
  return ctx;
};
