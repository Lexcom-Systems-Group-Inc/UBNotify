import colors from 'vuetify/es5/util/colors'

export default {
  // Disable server-side rendering (https://go.nuxtjs.dev/ssr-mode)
  ssr: false,

  // Target (https://go.nuxtjs.dev/config-target)
  target: 'static',

  // Global page headers (https://go.nuxtjs.dev/config-head)
  head: {
    titleTemplate: '%s',
    title: 'UBNotify',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Welcome to UBNotify! Send and receive messages at scale with Messaging APIs. Reach customers in over 180 countries and join the millions of developers who depend on UBNotify to deliver messages reliably.' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/UBNotify-small.png' }],
  },

  // Global CSS (https://go.nuxtjs.dev/config-css)
  css: ['@/assets/css/common.css'],

  // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
  plugins: [
    '~/plugins/axios',
    '~plugins/filters.js',
    { src: '~/plugins/persistedState.client.js' },
  ],

  // Auto import components (https://go.nuxtjs.dev/config-components)
  components: true,

  // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
    '@nuxtjs/moment',
  ],

  // Modules (https://go.nuxtjs.dev/config-modules)
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/sentry',
  ],

  // Axios module configuration (https://go.nuxtjs.dev/config-axios)
  axios: {
    baseURL: process.env.API_URL || 'http://localhost:1337', // Used as fallback if no runtime config is provided
  },

  // Sentry module configuration (https://https://sentry.nuxtjs.org)
  sentry: {
    dsn: process.env.SENTRY_DSN,
    config: {
      environment: 'dev',
    }, // Additional config
  },

  publicRuntimeConfig: {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    sentryDsn: process.env.SENTRY_DSN,
    axios: {
      browserBaseURL: process.env.API_URL,
    },
  },

  // Vuetify module configuration (https://go.nuxtjs.dev/config-vuetify)
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    treeShake: true,
    theme: {
      dark: false,
      themes: {
        light: {
          lightColor: colors.blueGrey.lighten5,
          darkColor: colors.blueGrey.darken3,
          lightAmber: '#FDFAF3',
          buttonColor: colors.amber.accent4,
          buttonColor2: colors.blueGrey.darken1,
          buttonColor3: colors.orange.darken3,
          editBtn: colors.teal.darken4,
          deleteBtn: colors.red.darken4,
          info: colors.indigo.darken4,
          error: colors.deepOrange.accent4,
          headerBG: colors.grey.darken4,
          footerBG: colors.grey.darken3,
        },
      },
    },
  },

  // Build Configuration (https://go.nuxtjs.dev/config-build)
  build: {},
}
