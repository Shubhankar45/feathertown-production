import { createContext, useContext, useCallback } from "react";
import useCatalogItems from "../hooks/useCatalogItems";

import sun from "../assets/birds/crop-sun-conure.jpg";
import grey from "../assets/birds/crop-african-grey.jpg";
import macaw from "../assets/birds/crop-macaw.jpg";
import green from "../assets/birds/crop-green-cheek.jpg";
import pineapple from "../assets/birds/crop-pineapple-conure.jpg";
import cocketail from "../assets/birds/crop-cockatiel.jpg";
import pine from "../assets/birds/crop-pineapple-conure.jpg";
import cinnamon from "../assets/birds/crop-cinnamon-conure.webp";

// Map asset paths from MongoDB seed to high-definition studio assets
const ASSET_MAP = {
  "/assets/Sun-conure.jfif": sun,
  "/assets/african.png": grey,
  "/assets/macaw.png": macaw,
  "/assets/green.jpg": green,
  "/assets/pineapple.jpeg": pineapple,
  "/assets/cocketail.jpg": cocketail,
  "/assets/pineapple.png": pine,
  "/assets/birds/cinnamon-conure.webp": cinnamon,
  "https://feathertown.online/assets/birds/cinnamon-conure.webp": cinnamon,
  "cinnamon-conure.webp": cinnamon,
  "Sun-conure.jfif": sun,
  "african.png": grey,
  "macaw.png": macaw,
  "green.jpg": green,
  "pineapple.jpeg": pineapple,
  "cocketail.jpg": cocketail,
  "pineapple.png": pine,
};

export function resolveBirdImage(img) {
  if (!img) return sun;
  if (ASSET_MAP[img]) return ASSET_MAP[img];
  return img;
}

const BirdsContext = createContext({
  birds: [],
  loading: true,
  error: null,
  refreshBirds: () => {},
  getBirdByIdOrSlug: () => null,
});

function normalizeBird(bird) {
  return {
    ...bird,
    id: bird._id || bird.id,
    image: resolveBirdImage(bird.image),
    rawImage: bird.image,
  };
}

export function BirdsProvider({ children }) {
  const { items: birds, loading, error, refresh: fetchBirds } = useCatalogItems("/api/birds", normalizeBird);

  const getBirdByIdOrSlug = useCallback(
    (idOrSlug) => {
      if (!idOrSlug) return null;
      const target = String(idOrSlug).toLowerCase().trim();
      return (
        birds.find(
          (b) =>
            String(b.id) === target ||
            String(b._id) === target ||
            (b.slug && b.slug.toLowerCase() === target) ||
            b.name.toLowerCase() === target
        ) || null
      );
    },
    [birds]
  );

  return (
    <BirdsContext.Provider
      value={{
        birds,
        loading,
        error,
        refreshBirds: fetchBirds,
        getBirdByIdOrSlug,
      }}
    >
      {children}
    </BirdsContext.Provider>
  );
}

export function useBirds() {
  const ctx = useContext(BirdsContext);
  if (!ctx) {
    throw new Error("useBirds must be used within a BirdsProvider");
  }
  return ctx;
}
