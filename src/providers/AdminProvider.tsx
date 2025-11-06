import React, { useState } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import type { DataProvider } from 'ra-core';

export type AdminData = {
  dataProvider: DataProvider;
};

type AdminContextProviderProps = {
  dataProvider: DataProvider;
  children: React.ReactNode;
};

export const AdminContextProvider: React.FC<AdminContextProviderProps> = ({ dataProvider, children }) => {
  const [adminState] = useState<AdminData>({ dataProvider });
  const [isDataUpdated, setIsDataUpdated] = useState<boolean>(false);
  return (
    <AdminContext.Provider value={{ adminState, isDataUpdated, setIsDataUpdated }}>
      {children}
    </AdminContext.Provider>
  );
};
