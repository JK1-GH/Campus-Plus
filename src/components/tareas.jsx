import { tareasPendientes } from '../domain/tareas.js'
import { formatoFecha } from '../domain/fechas.js'

export default function Tareas({ datos, usuario }) {
  const lista = tareasPendientes(datos.tareas, usuario)
  const materiaDe = (x) => datos.materias.find((m) => m.id === x.materiaId)

  return (
    <section aria-labelledby="titulo-tareas">
      <h2 id="titulo-tareas" className="mb-3 text-xl font-semibold">
        Mis tareas
      </h2>
      {lista.length === 0 ? (
        <p className="rounded-lg bg-tarjeta p-4 shadow">
          No tienes tareas pendientes.
        </p>
      ) : (
        <ul className="space-y-3">
          {lista.map((x) => {
            const materia = materiaDe(x)
            return (
              <li key={x.id} className="rounded-lg bg-tarjeta p-4 shadow">
                <p className="font-semibold">{x.titulo || materia.titulo}</p>
                <p className="text-sm">{materia.autor}</p>
                <p className="mt-2">Entrega: {formatoFecha(x.vence)}</p>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
//ayuda