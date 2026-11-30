
export function tareasPendientes(tareas, usuario) {
    return tareas.filter((x) => x.usuario === usuario &&
!x.completado)
}