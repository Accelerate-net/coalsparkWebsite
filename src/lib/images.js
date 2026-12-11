// Resolve an image by its path under src/assets (e.g. 'featured-menu/rainbow-rubian.jpg').
const files = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png}', { eager: true });

export function asset(path) {
  if (!path) return undefined;
  const mod = files[`/src/assets/${path}`];
  if (!mod) throw new Error(`Image not found in src/assets: ${path}`);
  return mod.default;
}
