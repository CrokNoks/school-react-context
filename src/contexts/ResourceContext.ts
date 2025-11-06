import { createContext } from "react";
import type { ResourceData } from "../providers/ResourceProvider";


interface ResourceContextType {
  resourceState: ResourceData;
  setResourceState: React.Dispatch<React.SetStateAction<ResourceData>>;
}
export const ResourceContext = createContext<ResourceContextType | undefined>(undefined);
