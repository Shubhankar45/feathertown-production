import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL("../", import.meta.url));
const fixtures = {
  accessories: { items: [], loading: false, error: null, refreshAccessories() {} },
  birds: { birds: [], loading: false, error: null },
  settings: { settings: { featuredBreeds: [{ name: "Deleted sample bird" }] } },
  cart: { items: [], addItem() {}, updateQuantity() {} },
};
globalThis.__catalogFixtures = fixtures;
const mocks = {
  AccessoriesContext: 'export const useAccessories = () => globalThis.__catalogFixtures.accessories;',
  BirdsContext: 'export const useBirds = () => globalThis.__catalogFixtures.birds; export const resolveBirdImage = image => image;',
  SettingsContext: 'export const useSettings = () => globalThis.__catalogFixtures.settings;',
  CartContext: 'export const useCart = () => globalThis.__catalogFixtures.cart;',
};
const server = await createServer({
  root,
  configFile: false,
  cacheDir: `${root}/.catalog-test-cache`,
  plugins: [{
    name: "catalog-fixtures",
    enforce: "pre",
    resolveId(id) {
      const name = id.match(/\/context\/(\w+)(?:\.jsx)?$/)?.[1];
      return mocks[name] ? `\0fixture:${name}` : null;
    },
    load(id) { return id.startsWith("\0fixture:") ? mocks[id.slice(9)] : null; },
  }, react()],
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});

try {
  const render = async (file) => {
    const { default: Component } = await server.ssrLoadModule(`/src/${file}.jsx`);
    return renderToStaticMarkup(createElement(MemoryRouter, null, createElement(Component)));
  };
  const best = "components/sections/BestSellers";
  const categories = "components/sections/CategoryPills";
  const featured = "components/sections/FeaturedBreeds";
  const promos = "components/sections/PromoBanners";
  const hero = "components/sections/ModernHero";

  assert.match(await render(best), /No pet supplies are available/);
  assert.doesNotMatch(await render(best), /prod-1|Foraging Bell|Deluxe Flight Cage/);
  assert.equal(await render(categories), "");
  assert.equal(await render(featured), "");
  assert.equal(await render(promos), "");
  assert.doesNotMatch(await render(hero), /Playtop Flight Cages|Java Wood Perches/);
  assert.match(await render("pages/Accessories"), /No products available yet/);

  fixtures.accessories.error = "API unavailable";
  assert.match(await render(best), /role="alert"/);
  assert.doesNotMatch(await render(best), /Foraging Bell|Deluxe Flight Cage/);
  fixtures.accessories.error = null;
  fixtures.accessories.items = [{ id: "real-1", slug: "real-food", name: "Actual Food", category: "Food", price: 0, stock: 2, image: "/real.jpg" }];
  assert.match(await render(best), /Actual Food/);
  assert.match(await render(best), /₹0/);
  assert.match(await render(categories), /Food &amp; Seeds/);
  assert.doesNotMatch(await render(categories), /Cages &amp; Homes|Healthy Treats/);
  assert.match(await render(hero), /Actual Food/);
  assert.match(await render(hero), /₹0/);

  fixtures.birds.birds = [{ id: "bird-1", name: "Kept Bird", price: 1000, image: "/bird.jpg" }];
  fixtures.accessories.items = [];
  assert.match(await render(featured), /Kept Bird/);
  assert.doesNotMatch(await render(featured), /Deleted sample bird/);
  assert.match(await render(categories), /Pet Birds/);
  assert.doesNotMatch(await render(categories), /Food &amp; Seeds/);
  assert.match(await render(best), /No pet supplies are available/);
  console.log("Catalog UI regressions passed: empty, failed, populated, zero price, and retained birds.");
} finally {
  await server.close();
  delete globalThis.__catalogFixtures;
}
