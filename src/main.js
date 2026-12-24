import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Import Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Import custom design system (after Bootstrap so tokens can override)
import './assets/design-tokens.css'
import './assets/main.css'

// Apply saved theme before app mounts so data-theme is set on first paint
const savedTheme = localStorage.getItem('theme')
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme)
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
