import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    usuarioActual: null // null significa que no ha iniciado sesión
  }),
  actions: {
    login(usuario, password) {
      // Simulamos una base de datos de usuarios
      if (usuario === 'admin' && password === '123') {
        this.usuarioActual = { nombre: 'Super Administrador', rol: 'admin' }
        return true
      } else if (usuario === 'docente' && password === '123') {
        this.usuarioActual = { nombre: 'Prof. Carlos Pérez', rol: 'docente' }
        return true
      }
      return false
    },
    logout() {
      this.usuarioActual = null
    }
  }
})