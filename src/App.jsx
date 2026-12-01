import { useState } from 'react'
import { crearSeed } from './data/seed.js'
import { hoyISO } from './domain/fechas.js'
import { agregarTarea } from './domain/tareas.js'
import FormTarea from './components/FormTarea.jsx'
import Tareas from './components/tareas.jsx'

const USUARIO = 'Betsaida' // Estudiante con sesión activa (el MVP no tiene login)

// Pensada primero para el celular: una sola columna de ~360 px
// que en pantallas grandes queda centrada.
export default function App({ hoy = hoyISO() }) {
  const semilla = crearSeed(hoy)
  const [tareas, setTareas] = useState(semilla.tareas)
  const datos = { ...semilla, tareas }

  function manejarAgregar(nuevaTarea) {
    setTareas(agregarTarea(tareas, { ...nuevaTarea, usuario: USUARIO, hoy }))
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-fondo text-texto">
      <header className="bg-primario p-4 text-fondo">
        <h1 className="text-xl font-bold">Campus+</h1>
      </header>
      <main className="flex-1 p-4">
        <FormTarea materias={datos.materias} onAgregar={manejarAgregar} />
        <Tareas datos={datos} usuario={USUARIO} />
      </main>
    </div>
  )
}