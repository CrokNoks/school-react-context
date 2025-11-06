import { createContext } from "react";
import type { AdminData } from "../providers/AdminProvider";


interface AdminContextType {
  adminState: AdminData;
  isDataUpdated: boolean;
  setIsDataUpdated: (value: boolean) => void;
}
export const AdminContext = createContext<AdminContextType | undefined>(undefined);
