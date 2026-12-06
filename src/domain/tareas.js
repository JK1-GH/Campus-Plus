import { sumarDias } from './fechas.js'

const PLAZO_DIAS = 7

export function tareasPendientes(tareas, usuario) {
    return tareas.filter((x) => x.usuario === usuario &&
!x.completado)
}

export function agregarTarea(tareas, { materiaId, titulo, usuario, hoy, fecha }) {
  const nueva = {
    id: `T${Date.now()}`,
    materiaId,
    titulo,
    usuario,
    vence: fecha || sumarDias(hoy, PLAZO_DIAS),
    completado: false,
  }
  return [...tareas, nueva]
}
export function quitarTarea(tareas, id) {
  return tareas.filter((x) => x.id !== id)
}