// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  modules: ["@nuxt/ui", "@prisma/nuxt", "@nuxthub/core", "@pinia/nuxt"],
  colorMode: {
    preference: "system",
  },
  ui: {
    global: true,
  },
  hub: {
    database: true,
  },
  nitro: {
    experimental: {
      openAPI: true,
    },
  },
});