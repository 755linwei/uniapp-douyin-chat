import { createSSRApp } from 'vue'
import pinia from './stores'

import App from './App.vue'
import cuCustom from './colorui/components/cu-custom.vue'

export function createApp() {
  const app = createSSRApp(App)

  app.use(pinia)
  app.component('cu-custom',cuCustom)
  return {
    app,
  }
}
