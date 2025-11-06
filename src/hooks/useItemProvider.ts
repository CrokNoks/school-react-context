import { useContext } from "react";
import { ItemContext } from "../contexts/ItemContext";

export const useItemProvider = () => {
  const context = useContext(ItemContext);
  
  return context?.itemState || {
    item: undefined,
  };
};