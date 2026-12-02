import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'wendell-balagot-portfolio',
    compatibilityDate: '2026-12-02',
    domains: ['wendell.balgt.com'],
  },
});
