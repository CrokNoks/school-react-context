import React, { useState } from 'react';
import { ResourceContext } from '../contexts/ResourceContext';

export type ResourceData = {
  name: string;
};

type ResourceContextProviderProps = {
  name: string;
  children: React.ReactNode;
};

export const ResourceContextProvider: React.FC<ResourceContextProviderProps> = ({ name, children }) => {
  const [resourceState, setResourceState] = useState<ResourceData>({ name });
  return (
    <ResourceContext.Provider value={{ resourceState, setResourceState }}>
      {children}
    </ResourceContext.Provider>
  );
};
