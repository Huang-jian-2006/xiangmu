import { createRouter, createWebHistory } from 'vue-router'
import login from "@/views/login/login.vue"
import layout from "@/views/layout.vue"
import accout from '@/views/accout.vue'
import menu from '@/views/menu.vue'
import order from '@/views/order.vue'
import accompany from '@/views/accompany.vue'
import contor from '@/views/contor.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/login", component: login },
    {
      path: "/",
      component: layout,
      children: [
        { path: '/accout', component: accout },
        { path: "/menu", component: menu },
        { path: '/order', component: order },
        { path: "/accompany", component: accompany },
        { path: "/contor", component: contor }
      ]
    },
  ],
})

export default router
