import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import LoginView from '../views/LoginView.vue'
import AdminCrear from '../views/admin/AdminCrear.vue'
import AdminAsignar from '../views/admin/AdminAsignar.vue'
import AdminAuditorias from '../views/admin/AdminAuditorias.vue'
import DocenteDashboard from '../views/docente/DocenteDashboard.vue'
import DocenteBienes from '../views/docente/DocenteBienes.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    
    // Rutas Admin
    { path: '/admin/crear', component: AdminCrear, meta: { requiresAuth: true, role: 'admin' } },
    { path: '/admin/asignar', component: AdminAsignar, meta: { requiresAuth: true, role: 'admin' } },
    { path: '/admin/auditorias', component: AdminAuditorias, meta: { requiresAuth: true, role: 'admin' } },
    
    // Rutas Docente
    { path: '/docente/dashboard', component: DocenteDashboard, meta: { requiresAuth: true, role: 'docente' } },
    { path: '/docente/bienes', component: DocenteBienes, meta: { requiresAuth: true, role: 'docente' } }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = !!authStore.usuarioActual

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } 
  else if (to.meta.requiresAuth && to.meta.role !== authStore.usuarioActual.rol) {
    next(authStore.usuarioActual.rol === 'admin' ? '/admin/crear' : '/docente/dashboard')
  } 
  else if (to.path === '/login' && isAuthenticated) {
    next(authStore.usuarioActual.rol === 'admin' ? '/admin/crear' : '/docente/dashboard')
  }
  else {
    next()
  }
})

export default router