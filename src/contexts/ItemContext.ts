import { createContext } from "react";
import type { ItemData } from "../providers/ItemProvider";


interface ItemContextType {
  itemState: ItemData;
}
export const ItemContext = createContext<ItemContextType | undefined>(undefined);
