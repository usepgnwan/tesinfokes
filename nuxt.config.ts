// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/image', '@nuxt/ui','@nuxt/icon'], 
  css: ['~/assets/css/main.css' ,'~/assets/css/nprogress.css'],
  runtimeConfig: {
    public: {
      secretForm: process.env.PUBLIC_SECRET_FORM,
      baseapi: process.env.BASE_API, 
    },
  }
})