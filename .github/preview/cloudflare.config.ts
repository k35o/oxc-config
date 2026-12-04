import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'oxc-config-preview',
    compatibilityDate: '2026-12-04',
    workersDev: true,
    previewUrls: true,
  },
});
