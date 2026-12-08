<script setup>
import { useBienesStore } from '@/stores/bienes'
const bienesStore = useBienesStore()
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow overflow-x-auto">
    <h2 class="text-xl font-bold mb-4">Registro de Auditoría</h2>
    <table class="min-w-full border">
      <thead class="bg-gray-800 text-white">
        <tr>
          <th class="p-3 text-left">Fecha y Hora</th>
          <th class="p-3 text-left">Acción</th>
          <th class="p-3 text-left">Detalle</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="log in bienesStore.auditorias" :key="log.id" class="border-b hover:bg-gray-50">
          <td class="p-3 text-sm text-gray-500">{{ log.fecha }}</td>
          <td class="p-3 text-sm font-bold text-blue-700">{{ log.accion }}</td>
          <td class="p-3 text-sm">{{ log.detalle }}</td>
        </tr>
        <tr v-if="bienesStore.auditorias.length === 0">
          <td colspan="3" class="p-4 text-center text-gray-500">No hay movimientos registrados.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>