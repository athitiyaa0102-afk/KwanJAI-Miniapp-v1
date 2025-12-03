import { createRouter, createWebHistory } from 'vue-router'
import Package from '@/pages/Package.vue'
import Confirm from '@/pages/Confirm.vue'
import Thank from '@/pages/thank.vue'
import Menu from '@/pages/menu.vue'
import StructureTree from '@/pages/StructureTree.vue'

const routes = [
  {
    path: '/package',
    name: 'Package',
    component: Package,
  },
  {
    path: '/confirm',
    name: 'Confirm',
    component: Confirm,
  },
  {
    path: '/thank',
    name: 'Thank',
    component: Thank,
  },
  {
    path: '/structure-tree',
    name: 'StructureTree',
    component: StructureTree,
  },
  {
    path: '/menu',
    name: 'Menu',
    component: Menu,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
