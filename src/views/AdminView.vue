<script setup>
import { ref } from 'vue'
import { useBienesStore } from '@/stores/bienes'

// Inicializamos el store
const bienesStore = useBienesStore()

// Variable reactiva para el formulario
const nuevoBien = ref({
  nombre: '',
  estado: 'Operativo',
  asignadoA: ''
})

// Función para guardar
const guardarBien = () => {
  if (nuevoBien.value.nombre.trim() === '' || nuevoBien.value.asignadoA.trim() === '') {
    alert('Por favor, completa los campos requeridos.')
    return
  }
  bienesStore.agregarBien({ ...nuevoBien.value })
  
  // Limpiar el formulario
  nuevoBien.value.nombre = ''
  nuevoBien.value.estado = 'Operativo'
  nuevoBien.value.asignadoA = ''
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-800">Panel de Administración de Bienes</h2>

    <!-- Formulario Responsivo -->
    <form @submit.prevent="guardarBien" class="bg-gray-50 p-4 rounded-md mb-8 border border-gray-200">
      <h3 class="text-lg font-semibold mb-4 text-gray-700">Registrar Nuevo Bien</h3>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nombre del Bien</label>
          <input v-model="nuevoBien.nombre" type="text" placeholder="Ej. Monitor HP 24'" class="w-full border border-gray-300 p-2 rounded focus:ring-blue-500 focus:border-blue-500" required>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select v-model="nuevoBien.estado" class="w-full border border-gray-300 p-2 rounded focus:ring-blue-500 focus:border-blue-500">
            <option>Operativo</option>
            <option>En reparación</option>
            <option>Dado de baja</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Asignado a (Aula/Lab)</label>
          <input v-model="nuevoBien.asignadoA" type="text" placeholder="Ej. Laboratorio 3" class="w-full border border-gray-300 p-2 rounded focus:ring-blue-500 focus:border-blue-500" required>
        </div>

        <div>
          <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200">
            + Agregar Bien
          </button>
        </div>
      </div>
    </form>

    <!-- Tabla Responsiva -->
    <div class="overflow-x-auto">
      <table class="min-w-full bg-white border border-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">ID</th>
            <th class="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Nombre</th>
            <th class="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Estado</th>
            <th class="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Asignación</th>
            <th class="py-3 px-4 border-b text-center text-sm font-semibold text-gray-700">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bien in bienesStore.listaBienes" :key="bien.id" class="hover:bg-gray-50 transition-colors">
            <td class="py-3 px-4 border-b text-sm text-gray-600">{{ bien.id }}</td>
            <td class="py-3 px-4 border-b text-sm font-medium text-gray-800">{{ bien.nombre }}</td>
            <td class="py-3 px-4 border-b text-sm">
              <span :class="{
                'bg-green-100 text-green-800': bien.estado === 'Operativo',
                'bg-yellow-100 text-yellow-800': bien.estado === 'En reparación',
                'bg-red-100 text-red-800': bien.estado === 'Dado de baja'
              }" class="px-2 py-1 rounded-full text-xs font-semibold">
                {{ bien.estado }}
              </span>
            </td>
            <td class="py-3 px-4 border-b text-sm text-gray-600">{{ bien.asignadoA }}</td>
            <td class="py-3 px-4 border-b text-center">
              <button @click="bienesStore.eliminarBien(bien.id)" class="text-red-500 hover:text-red-700 font-medium text-sm">
                Eliminar
              </button>
            </td>
          </tr>
          <tr v-if="bienesStore.listaBienes.length === 0">
            <td colspan="5" class="py-6 text-center text-gray-500">No hay bienes registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>