<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const credenciales = ref({ usuario: '', password: '' })
const errorMsg = ref('')

const iniciarSesion = () => {
  const exito = authStore.login(credenciales.value.usuario, credenciales.value.password)
  if (exito) {
    // Redirigir según el rol
    if (authStore.usuarioActual.rol === 'admin') {
      router.push('/admin/crear')
    } else {
      router.push('/docente/dashboard')
    }
  } else {
    errorMsg.value = 'Usuario o contraseña incorrectos'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-200 p-4">
    <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-blue-900 mb-6">Acceso al Sistema</h2>
      
      <form @submit.prevent="iniciarSesion" class="flex flex-col gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Usuario (admin o docente)</label>
          <input v-model="credenciales.usuario" type="text" class="w-full border p-2 rounded mt-1" required>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Contraseña (es 123)</label>
          <input v-model="credenciales.password" type="password" class="w-full border p-2 rounded mt-1" required>
        </div>
        
        <p v-if="errorMsg" class="text-red-500 text-sm font-semibold">{{ errorMsg }}</p>
        
        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded mt-2">
          Ingresar
        </button>
      </form>
    </div>
  </div>
</template>