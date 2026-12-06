import { sumarDias } from '../domain/fechas.js'
// Datos de ejemplo Campus+ 
// Las fechas se calculan a partir de "hoy" para que siempre se vean cercanas.
export function crearSeed(hoy) {
    const en = (dias) => sumarDias(hoy, dias)
    return {
               materias: [
            { id: 'M1', nombre: 'Ingenieria de Software', profesor: 'Prof. Laura Méndez' },
            { id: 'M2', nombre: 'Redes de Computadoras', profesor: 'Prof. Carlos Ruiz' },
            { id: 'M3', nombre: 'Programación Web', profesor: 'Prof. Ana Torres' },
            { id: 'M4', nombre: 'Bases de Datos', profesor: 'Prof. Jorge Salas' },
            { id: 'M5', nombre: 'Metodologías Ágiles', profesor: 'Prof. Sofía Vega' },
            { id: 'M6', nombre: 'Programación en Python', profesor: 'Prof. Diego Ramos' },
            { id: 'M7', nombre: 'Sistemas Operativos', profesor: 'Prof. Elena Castro' },
        ],

    tareas: [
            { id: 'T1', materiaId: 'M1', usuario: 'Betsaida', vence: en(5), completado:
false },
            { id: 'T2', materiaId: 'M2', usuario: 'Betsaida', vence: en(1), completado:
false },
            { id: 'T3', materiaId: 'M3', usuario: 'Betsaida', vence: en(-2), completado:
false },
            { id: 'T4', materiaId: 'M5', usuario: 'Ian', vence: en(3), completado:
false },
            { id: 'T5', materiaId: 'M4', usuario: 'Ian', vence: en(4), completado:
false },
            { id: 'T6', materiaId: 'M4', usuario: 'Ricardo', vence: en(9), completado:
false },
            { id: 'T7', materiaId: 'M7', usuario: 'Ricardo', vence: en(6), completado:
false },
        ],
    }
}