// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/ui", "@nuxtjs/google-fonts", "@nuxt/fonts"],
  colorMode: {
    preference: "light",
  },
  ui: {
    global: true,
  },
});
