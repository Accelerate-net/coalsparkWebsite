import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://coalspark.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: true,
  // Optional override, handy when building from a sandbox that cannot delete temp files.
  ...(process.env.ASTRO_CACHE_DIR ? { cacheDir: process.env.ASTRO_CACHE_DIR } : {}),
});
