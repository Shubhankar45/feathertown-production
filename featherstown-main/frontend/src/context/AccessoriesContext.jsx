import { createContext, useContext } from "react";
import useCatalogItems from "../hooks/useCatalogItems";
import { resolveProductImage } from "../utils/productImages";

const AccessoriesContext = createContext(null);

function normalizeAccessory(item) {
  return {
    ...item,
    id: item._id || item.id,
    image: resolveProductImage(item),
  };
}

export function AccessoriesProvider({ children }) {
  const { items, loading, error, refresh } = useCatalogItems("/api/accessories", normalizeAccessory);
  return (
    <AccessoriesContext.Provider value={{ items, loading, error, refreshAccessories: refresh }}>
      {children}
    </AccessoriesContext.Provider>
  );
}

// This context follows the app's shared provider/hook module convention.
// eslint-disable-next-line react-refresh/only-export-components
export function useAccessories() {
  const context = useContext(AccessoriesContext);
  if (!context) throw new Error("useAccessories must be used within an AccessoriesProvider");
  return context;
}
