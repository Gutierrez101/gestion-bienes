<script setup>
import { useBienesStore } from '@/stores/bienes'
const bienesStore = useBienesStore()
</script>

<template>
  <h2 class="text-2xl font-bold mb-6 text-gray-800">Dashboard General</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    
    <div class="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
      <h3 class="text-lg opacity-80">Total de Bienes Universitarios</h3>
      <p class="text-5xl font-bold mt-2">{{ bienesStore.totalBienes }}</p>
    </div>

    <div class="bg-green-600 text-white p-6 rounded-xl shadow-lg">
      <h3 class="text-lg opacity-80">Equipos Operativos</h3>
      <p class="text-5xl font-bold mt-2">{{ bienesStore.bienesOperativos }}</p>
    </div>
    
  </div>
</template>