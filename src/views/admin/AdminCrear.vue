<script setup>
import { ref } from 'vue'
import { useBienesStore } from '@/stores/bienes'

const bienesStore = useBienesStore()
const nuevoBien = ref({ nombre: '', estado: 'Operativo', docenteAsignado: '' })

const guardar = () => {
  bienesStore.agregarBien(nuevoBien.value)
  alert('Bien creado exitosamente')
  nuevoBien.value = { nombre: '', estado: 'Operativo', docenteAsignado: '' }
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow">
    <h2 class="text-xl font-bold mb-4">Registrar Nuevo Bien</h2>
    <form @submit.prevent="guardar" class="flex flex-col gap-4 max-w-md">
      <input v-model="nuevoBien.nombre" type="text" placeholder="Nombre (Ej. Silla)" class="border p-2 rounded" required>
      <select v-model="nuevoBien.estado" class="border p-2 rounded">
        <option>Operativo</option>
        <option>En reparación</option>
      </select>
      <input v-model="nuevoBien.docenteAsignado" type="text" placeholder="Ubicación inicial" class="border p-2 rounded" required>
      <button class="bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">Guardar</button>
    </form>
  </div>
</template>