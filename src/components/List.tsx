/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useDataProvider } from "../hooks/useDataProvider";
import { useResourceProvider } from "../hooks/useResourceProvider";
import { ItemContextProvider } from "../providers/ItemProvider";
import { useIsDataUpdated } from "../hooks/useIsDataUpdated";

export default function List({ children }: { children?: React.ReactNode }) {
  const dataProvider = useDataProvider();
  const resource = useResourceProvider();
  const [list, setList] = useState<Record<string, any>>([]);
  const { isDataUpdated, setIsDataUpdated } = useIsDataUpdated();

  useEffect(() => {
      if (!dataProvider || !resource) {
        console.error("Data provider or resource is not available.");
        return;
      }
      dataProvider.getList(resource.name, { pagination: { page: 1, perPage: 10 }, sort: { field: 'id', order: 'ASC' } }).then((response) => {
        setList((response as any).data);
      });
      setIsDataUpdated(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDataUpdated]);
  return (
    <>
      <h1>Liste des {resource.name}</h1>
      <p>Voici la liste des {resource.name} disponibles.</p>
      <table>
        <thead>
          <tr>{children}</tr>
        </thead>
        <tbody>
        {list.map((item: any, index: number) => {
          return (
            <ItemContextProvider item={item} key={`${resource.name}--${index}`}>
              {children}
            </ItemContextProvider>
          );
        })}
        </tbody>
      </table>
    </>
  );
}
