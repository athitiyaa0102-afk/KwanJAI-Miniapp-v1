import { createRouter, createWebHistory } from 'vue-router'
import Package from '../pages/Package.vue'

const routes = [
  {
    path: '/',
    name: 'Package',
    component: Package,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
