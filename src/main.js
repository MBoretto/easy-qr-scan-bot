import { createApp } from 'vue'
import App from './App.vue'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import "@mdi/font/css/materialdesignicons.css";
import "./vuetify-compat.css";

const vuetify = createVuetify({
  components,
  directives,
  // Vuetify 4 compatibility: keep Vuetify 3 behaviour
  theme: { defaultTheme: 'light' },
  display: { thresholds: { md: 960, lg: 1280, xl: 1920, xxl: 2560 } },
  defaults: { VBtn: { class: 'text-uppercase' } },
})

const app = createApp(App)
// binding Telegram Mini App functions
app.config.globalProperties.TMA = window.Telegram.WebApp
app.use(vuetify)
app.mount('#app')
