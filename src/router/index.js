import { createRouter, createWebHistory } from 'vue-router'
import Package from '@/pages/Package.vue'

const routes = [
  {
    path: '/package',
    name: 'Package',
    component: Package,
  },
  {
    path: '/',
    redirect: '/package',   // เข้ามาหน้าแรกให้เด้งไป /package เลย
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
