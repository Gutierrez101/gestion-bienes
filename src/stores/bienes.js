import { defineStore } from 'pinia'

export const useBienesStore = defineStore('bienes', {
  state: () => ({
    listaBienes: [
      { id: 1, nombre: 'Proyector Epson', estado: 'Operativo', docenteAsignado: 'Prof. Carlos Pérez' }
    ],
    auditorias: []
  }),
  actions: {
    registrarAuditoria(accion, detalle) {
      this.auditorias.unshift({ id: Date.now(), fecha: new Date().toLocaleString(), accion, detalle })
    },
    agregarBien(nuevoBien) {
      this.listaBienes.push({ id: Date.now(), ...nuevoBien })
      this.registrarAuditoria('Creación', `Bien creado y asignado a: ${nuevoBien.docenteAsignado}`)
    },
    actualizarAsignacion(id, nuevoDocente) {
      const bien = this.listaBienes.find(b => b.id === id)
      if (bien) {
        bien.docenteAsignado = nuevoDocente
        this.registrarAuditoria('Reasignación', `${bien.nombre} reasignado a ${nuevoDocente}`)
      }
    }
  },
  getters: {
    totalBienes: (state) => state.listaBienes.length,
    bienesOperativos: (state) => state.listaBienes.filter(b => b.estado === 'Operativo').length,
    bienesDelDocente: (state) => (nombreDocente) => {
      return state.listaBienes.filter(b => b.docenteAsignado === nombreDocente)
    }
  }
})