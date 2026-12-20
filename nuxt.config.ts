// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', 'shadcn-nuxt', 'motion-v/nuxt'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  build: {
    transpile: ['trpc-nuxt'],
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  eslint: {
    checker: true,
  },
  shadcn: {
    prefix: '',
    componentDir: './app/components/ui',
  },
  motionV: {
    directives: true,
    presets: {},
  },
});
