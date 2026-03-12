import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { bindAppStore } from './api/client'
import { useAppStore } from './stores/app'
import './assets/styles/globals.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(i18n)

bindAppStore(() => useAppStore().apiServer)

app.mount('#app')
