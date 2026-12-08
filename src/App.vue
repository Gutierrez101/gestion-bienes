<script setup>
import { RouterLink, RouterView, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const cerrarSesion = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <RouterView v-if="route.path === '/login'" />

  <div v-else class="min-h-screen bg-gray-100 flex flex-col md:flex-row">
    
    <!-- Sidebar Dinámico -->
    <nav class="w-full md:w-64 bg-blue-900 text-white flex flex-col justify-between p-6">
      
      <div>
        <div class="mb-8">
          <h1 class="text-2xl font-bold text-blue-100">Gestión U</h1>
          <p class="text-xs text-blue-300 mt-1">Hola, {{ authStore.usuarioActual?.nombre }}</p>
        </div>
        
        <div v-if="authStore.usuarioActual?.rol === 'admin'" class="flex flex-col gap-2">
          <h2 class="text-xs uppercase font-bold text-gray-400 mb-1">Panel Administrador</h2>
          <RouterLink to="/admin/crear" class="hover:bg-blue-800 p-2 rounded text-sm">Crear Bien</RouterLink>
          <RouterLink to="/admin/asignar" class="hover:bg-blue-800 p-2 rounded text-sm">Asignaciones</RouterLink>
          <RouterLink to="/admin/auditorias" class="hover:bg-blue-800 p-2 rounded text-sm">Auditorías</RouterLink>
        </div>

        <div v-if="authStore.usuarioActual?.rol === 'docente'" class="flex flex-col gap-2">
          <h2 class="text-xs uppercase font-bold text-gray-400 mb-1">Panel Docente</h2>
          <RouterLink to="/docente/dashboard" class="hover:bg-blue-800 p-2 rounded text-sm">Dashboard</RouterLink>
          <RouterLink to="/docente/bienes" class="hover:bg-blue-800 p-2 rounded text-sm">Mis Bienes Asignados</RouterLink>
        </div>
      </div>

      <button @click="cerrarSesion" class="mt-8 bg-red-600 hover:bg-red-700 text-white p-2 rounded text-sm w-full font-bold">
        Cerrar Sesión
      </button>
    </nav>

    <main class="flex-1 p-8 w-full overflow-x-auto">
      <RouterView />
    </main>
  </div>
</template>