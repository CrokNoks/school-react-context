import { useContext } from "react";
import { AdminContext } from "../contexts/AdminContext";

export const useIsDataUpdated = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useSubscription doit être utilisé dans un SubscriptionProvider');
  }
  return {
    isDataUpdated: context.isDataUpdated, setIsDataUpdated: context.setIsDataUpdated
  };
};