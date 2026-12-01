
import { sumarDias } from './fechas'

const PLAZO_DIAS = 7
export function tareasPendientes(tareas, usuario) {
    return tareas.filter((x) => x.usuario === usuario &&
!x.completado)
}

export function agregarTarea(tareas, { materiaId, titulo, usuario, hoy, entrega }) {
  const nueva = {
    id: `T${Date.now()}`,
    materiaId,
    titulo,
    usuario,
    entrega: entrega || sumarDias(hoy, PLAZO_DIAS),
    completado: false,
  }
  return [...tareas, nueva]
}