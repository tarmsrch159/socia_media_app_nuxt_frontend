/// <reference types="nuxt" />
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      apiBaseUrl: 'http://127.0.0.1:8000/'
    }
  },

  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
     '@pinia-plugin-persistedstate/nuxt'
  ],
pinia: {
    storesDirs: ['./app/stores/**']
  },
  srcDir: 'app', 

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Modern Social',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
