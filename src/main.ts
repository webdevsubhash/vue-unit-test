import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import PrimeVue, { primeVueConfig } from './config/primevue'

const app = createApp(App)
app.use(PrimeVue, primeVueConfig)
app.use(createPinia())
app.mount('#app')
