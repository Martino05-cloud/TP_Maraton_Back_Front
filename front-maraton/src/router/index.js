import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/homeView.vue'),
    },
    {
      path: '/Atletas',
      name: 'atletasView',
      component: () => import('../views/atletasView.vue'),
    },
    {
      path: '/Ciudades',
      name: 'ciudadesView',
      component: () => import('../views/ciudadesView.vue'),
    },
    {
      path: '/update-ciudades/:id',
      name: 'updateCiudad',
      component: () => import('../components/ciudades/updateCiudadView.vue'),
    },
    {
      path: '/update-atletas/:id',
      name: 'updateAtleta',
      component: () => import('../components/atletas/updateAtletaView.vue'),
    }
  ],
})

export default router
