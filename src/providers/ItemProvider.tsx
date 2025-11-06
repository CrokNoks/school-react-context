import React, { useState } from 'react';
import { ItemContext } from '../contexts/ItemContext';

export type ItemData = unknown

type ItemContextProviderProps = {
  item: ItemData;
  children: React.ReactNode;
};

export const ItemContextProvider: React.FC<ItemContextProviderProps> = ({ item, children }) => {
  const [itemState] = useState<ItemData>({ item });
  return (
    <ItemContext.Provider value={{ itemState }}>
      <tr>
      {children}
      </tr>
    </ItemContext.Provider>
  );
};
