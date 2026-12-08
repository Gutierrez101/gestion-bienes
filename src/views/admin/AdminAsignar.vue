<script setup>
import { ref } from 'vue'
import { useBienesStore } from '@/stores/bienes'

const bienesStore = useBienesStore()
const nuevaAsignacion = ref({}) // Objeto para guardar el input de cada fila temporalmente

const actualizar = (bienId) => {
  if(nuevaAsignacion.value[bienId]) {
    bienesStore.actualizarAsignacion(bienId, nuevaAsignacion.value[bienId])
    nuevaAsignacion.value[bienId] = '' // Limpiar el input
    alert('Asignación actualizada')
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow overflow-x-auto">
    <h2 class="text-xl font-bold mb-4">Asignar / Mover Bienes</h2>
    <table class="min-w-full border">
      <thead class="bg-gray-100">
        <tr>
          <th class="p-3 text-left">Bien</th>
          <th class="p-3 text-left">Ubicación Actual</th>
          <th class="p-3 text-left">Nueva Ubicación</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="bien in bienesStore.listaBienes" :key="bien.id" class="border-b">
          <td class="p-3">{{ bien.nombre }}</td>
          <td class="p-3">{{ bien.docenteAsignado }}</td>
          <td class="p-3 flex gap-2">
            <input v-model="nuevaAsignacion[bien.id]" type="text" placeholder="Nueva aula..." class="border p-1 rounded text-sm w-32">
            <button @click="actualizar(bien.id)" class="bg-green-600 text-white px-3 py-1 rounded text-sm">Mover</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>