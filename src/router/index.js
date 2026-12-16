import { createRouter, createWebHashHistory } from 'vue-router'
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: () => import('../views/GalleryView.vue'),
    },  
    {
      path: '/gallery/:slug',
      name: 'artwork',
      component: () => import('../views/ArtworkView.vue'),
      props: true,
    },
      
    
    {
      path: '/artists',
      name: 'artists',
      component: () => import('../views/ArtistsView.vue'),
    },  
    {
      path: '/artists/:slug',
      name: 'artist',
      component: () => import('../views/ArtistView.vue'),
      props: true,
    },
      
    
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('../views/FavoritesView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
  scrollBehavior() {
    return {top: 0, behavior: 'smooth'}
  },
})

export default router
