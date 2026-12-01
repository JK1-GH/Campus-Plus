import { useState } from 'react'
import Boton from './Boton.jsx'

export default function FormTarea({ materias, onAgregar }) {
  const [materiaId, setMateriaId] = useState('')
  const [titulo, setTitulo] = useState('')
  const [entrega, setEntrega] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (!materiaId || !titulo.trim()) return
    onAgregar({ materiaId, titulo: titulo.trim(), entrega })
    setMateriaId('')
    setTitulo('')
    setEntrega('')
  }

  return (
    <form onSubmit={enviar} className="mb-6 space-y-3 rounded-lg bg-tarjeta p-4 shadow">
      <h2 className="text-xl font-semibold">Agregar tarea</h2>

      <div>
        <label htmlFor="materia" className="block text-sm">
          Materia
        </label>
        <select
          id="materia"
          value={materiaId}
          onChange={(e) => setMateriaId(e.target.value)}
          className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
        >
          <option value="">Elige una materia...</option>
          {materias.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nombre} ({m.clave || m.id})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="titulo" className="block text-sm">
          Tarea
        </label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej. Entregar práctica"
          className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
        />
      </div>

      <div>
        <label htmlFor="entrega" className="block text-sm">
          Fecha límite (opcional)
        </label>
        <input
          id="entrega"
          type="date"
          value={entrega}
          onChange={(e) => setEntrega(e.target.value)}
          className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
        />
      </div>

      <Boton type="submit">Agregar tarea</Boton>
    </form>
  )
}