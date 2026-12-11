import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'xiniha-website',
    compatibilityDate: '2026-12-11',
    domains: ['xiniha.dev'],
    assets: {
      htmlHandling: 'auto-trailing-slash',
    },
    observability: {
      enabled: true,
    },
  },
})
