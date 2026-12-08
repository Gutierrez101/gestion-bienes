<script setup>
import { useBienesStore } from '@/stores/bienes'

// Solo leemos el store, no necesitamos modificarlo aquí
const bienesStore = useBienesStore()
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-2 text-gray-800">Consulta de Bienes Universitarios</h2>
    <p class="text-gray-600 mb-6">Listado de equipos y mobiliario disponible.</p>

    <!-- Vista de Cuadrícula (Cards) ideal para móviles y lectura rápida -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <!-- Tarjeta iterativa por cada bien -->
      <div 
        v-for="bien in bienesStore.listaBienes" 
        :key="bien.id" 
        class="border border-gray-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-gray-50"
      >
        <div class="flex justify-between items-start mb-4">
          <h3 class="font-bold text-lg text-blue-900">{{ bien.nombre }}</h3>
          <span :class="{
            'bg-green-100 text-green-800': bien.estado === 'Operativo',
            'bg-yellow-100 text-yellow-800': bien.estado === 'En reparación',
            'bg-red-100 text-red-800': bien.estado === 'Dado de baja'
          }" class="px-2 py-1 rounded text-xs font-bold">
            {{ bien.estado }}
          </span>
        </div>
        
        <div class="text-sm text-gray-700 flex flex-col gap-2">
          <p>
            <strong class="font-semibold text-gray-500">ID de Inventario:</strong> 
            {{ bien.id }}
          </p>
          <p>
            <strong class="font-semibold text-gray-500">Ubicación:</strong> 
            {{ bien.asignadoA }}
          </p>
        </div>
      </div>

    </div>

    <!-- Mensaje si está vacío -->
    <div v-if="bienesStore.listaBienes.length === 0" class="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300 mt-4">
      <p class="text-gray-500">El sistema no reporta bienes registrados en este momento.</p>
    </div>
  </div>
</template>