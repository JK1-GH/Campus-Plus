import { crearSeed } from '../data/seed.js'
import { tareasPendientes } from './tareas.js'
const hoy = '2026-11-18'
describe('HU-01 · tareas pendientes', () => {
    it('devuelve solo las tareas del usuario', () => {
        const { tareas } = crearSeed(hoy)
        const lista = tareasPendientes(tareas, 'Betsaida')
    expect(lista).toHaveLength(3)
    expect(lista.every((p) => p.usuario === 'Betsaida')).toBe(true)
    })
    it('no incluye las tareas ya completas', () => {
        const tareas = [
            { id: 'T1', materiaId: 'M1', usuario: 'Betsaida', vence: '2026-11-23',
completado: true },
            { id: 'T2', materiaId: 'M2', usuario: 'Betsaida', vence: '2026-11-23',
completado: false },
    ]
    expect(tareasPendientes(tareas, 'Betsaida').map((p) =>
p.id)).toEqual(['T2'])
    })
    it('devuelve una lista vacía si el usuario no tiene tareas', () => {
        const { tareas } = crearSeed(hoy)
        expect(tareasPendientes(tareas, 'nadie')).toEqual([])
    })
})