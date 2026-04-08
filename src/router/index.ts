import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/tentang',
      name: 'tentang',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/program',
      name: 'program',
      component: () => import('../views/ProgramView.vue'),
    },
    {
      path: '/galeri',
      name: 'galeri',
      component: () => import('../views/GalleryView.vue'),
    },
    {
      path: '/kontak',
      name: 'kontak',
      component: () => import('../views/ContactView.vue'),
    },
  ],
})

export default router
