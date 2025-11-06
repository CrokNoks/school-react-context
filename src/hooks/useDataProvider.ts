import { useContext } from "react";
import { AdminContext } from "../contexts/AdminContext";

export const useDataProvider = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useSubscription doit être utilisé dans un SubscriptionProvider');
  }
  return context.adminState.dataProvider;
};