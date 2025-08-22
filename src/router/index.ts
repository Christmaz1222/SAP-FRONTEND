// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'

const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('../views/DashboardView.vue'),
      },
      {
        path: 'migracion',
        name: 'migracion',
        component: () => import('../views/MigracionView.vue'),
      },
      // --- AÑADE ESTAS NUEVAS RUTAS ---
      {
        path: 'boletas', // la URL será /boletas
        name: 'boletas', // debe coincidir con 'route' en Sidebar.vue
        component: () => import('../views/BoletasView.vue'),
      },
      {
        path: 'certificaciones', // la URL será /certificaciones
        name: 'certificaciones', // debe coincidir con 'route' en Sidebar.vue
        component: () => import('../views/CertificacionesView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router