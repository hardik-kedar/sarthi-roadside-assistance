import { createContext, useContext, useMemo } from "react";

import { createMapProvider } from "../../services/map-provider";

const MapProviderContext = createContext(null);

export function MapProvider({ children }) {
  const value = useMemo(() => createMapProvider(), []);

  return <MapProviderContext.Provider value={value}>{children}</MapProviderContext.Provider>;
}

export function useMapProvider() {
  const context = useContext(MapProviderContext);

  if (!context) {
    throw new Error("useMapProvider must be used inside MapProvider");
  }

  return context;
}
