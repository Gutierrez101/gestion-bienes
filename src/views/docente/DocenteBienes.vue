<script setup>
import { computed } from 'vue'
import { useBienesStore } from '@/stores/bienes'
import { useAuthStore } from '@/stores/auth'

const bienesStore = useBienesStore()
const authStore = useAuthStore()

const misBienes = computed(() => {
  return bienesStore.bienesDelDocente(authStore.usuarioActual.nombre)
})
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-6">Inventario Asignado</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="bien in misBienes" :key="bien.id" class="border p-4 rounded-xl shadow-sm bg-gray-50">
        <h3 class="font-bold text-lg text-blue-900">{{ bien.nombre }}</h3>
        <p class="text-sm mt-2"><strong>Estado:</strong> {{ bien.estado }}</p>
        <p class="text-sm"><strong>Ubicación:</strong> {{ bien.docenteAsignado }}</p>
        <p class="text-xs text-gray-400 mt-2">ID: {{ bien.id }}</p>
      </div>
    </div>
  </div>
</template>