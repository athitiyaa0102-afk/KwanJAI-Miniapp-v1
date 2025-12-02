import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './index.css'   // << ใช้ไฟล์นี้เท่านั้น !!!

createApp(App)
  .use(router)
  .mount('#app')
