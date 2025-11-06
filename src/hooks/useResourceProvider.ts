import { useContext } from "react";
import { ResourceContext } from "../contexts/ResourceContext";

export const useResourceProvider = () => {
  const context = useContext(ResourceContext);
  if (!context) {
    throw new Error('useSubscription doit être utilisé dans un SubscriptionProvider');
  }
  return context.resourceState;
};