/**
 * Resolves product images cleanly so seeded/DB items always show
 * authentic studio product photography instead of broken/off-topic stock URLs.
 */
const SLUG_IMAGE_MAP = {
  "deluxe-flight-cage-playtop": "/assets/products/flight-cage.jpg",
  "all-natural-conure-blend-1kg": "/assets/products/seed-blend.jpg",
  "natural-java-wood-perch-30cm": "/assets/products/java-perch.jpg",
  "foraging-coconut-shell-toy": "/assets/products/foraging-toy.jpg",
  "no-drip-gravity-waterer-500ml": "/assets/products/waterer.jpg",
  "calcium-mineral-block-iodine": "/assets/products/mineral-block.jpg",
  "cotton-rope-spiral-boing-swing": "/assets/products/rope-swing.jpg",
  "double-stainless-clamp-bowls": "/assets/products/steel-bowls.jpg",
};

const CATEGORY_FALLBACK = {
  cages: "/assets/products/flight-cage.jpg",
  food: "/assets/products/seed-blend.jpg",
  perches: "/assets/products/java-perch.jpg",
  toys: "/assets/products/foraging-toy.jpg",
  waterers: "/assets/products/waterer.jpg",
  health: "/assets/products/mineral-block.jpg",
  treats: "/assets/products/seed-blend.jpg",
  grooming: "/assets/products/waterer.jpg",
  bowls: "/assets/products/steel-bowls.jpg",
};

const LEGACY_UNSPLASH_IDS = [
  "photo-1548767797-d8c844163c4c",
  "photo-1555685812-4b943f1cb0eb",
  "photo-1583337130417-3346a1be7dee",
  "photo-1543466835-00a7907e9de1",
  "photo-1576201836106-db1758fd1c97",
  "photo-1607990281513-2c110a25bd8c",
  "photo-1598133894008-61f7fdb8cc3a",
];

export function resolveProductImage(product) {
  if (!product) return "/assets/products/seed-blend.jpg";
  const slug = String(product.slug || "").toLowerCase().trim();
  const rawImg = product.image || product.images?.[0] || "";
  const isLegacyUnsplash = LEGACY_UNSPLASH_IDS.some((id) => rawImg.includes(id));

  if (SLUG_IMAGE_MAP[slug] && (!rawImg || isLegacyUnsplash)) {
    return SLUG_IMAGE_MAP[slug];
  }
  if (rawImg && !isLegacyUnsplash) {
    return rawImg;
  }
  const cat = String(product.category || "").toLowerCase().trim();
  return CATEGORY_FALLBACK[cat] || "/assets/products/foraging-toy.jpg";
}
