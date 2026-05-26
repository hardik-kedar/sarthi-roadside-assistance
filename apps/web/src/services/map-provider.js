export const MAP_PROVIDERS = {
  GOOGLE: "google",
  MAPBOX: "mapbox",
  MOCK: "mock",
};

export function getMapProvider() {
  return import.meta.env.VITE_MAP_PROVIDER || MAP_PROVIDERS.MOCK;
}

export function createMapProvider() {
  const provider = getMapProvider();

  return {
    provider,
    isMock: provider === MAP_PROVIDERS.MOCK,
    geocode: async () => null,
    reverseGeocode: async () => null,
    getDirections: async () => null,
  };
}
