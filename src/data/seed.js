import { sumarDias } from '../domain/fechas.js'
// Datos de ejemplo Campus+ 
// Las fechas se calculan a partir de "hoy" para que siempre se vean cercanas.
export function crearSeed(hoy) {
    const en = (dias) => sumarDias(hoy, dias)
    return {
        materias: [
            { id: 'M1', titulo: 'Ingenieria de Software', autor: 'Ian Sommerville',
tema: 'software', ejemplares: 2 },
            { id: 'M2', titulo: 'Redes de Computadoras', autor: 'Andrew Tanenbaum',
tema: 'redes', ejemplares: 1 },
            { id: 'M3', titulo: 'Clean Code', autor: 'Robert C. Martin', tema:
'software', ejemplares: 1 },
            { id: 'M4', titulo: 'Bases de Datos', autor: 'Abraham Silberschatz',
tema: 'datos', ejemplares: 3 },
            { id: 'M5', titulo: 'Scrum', autor: 'Jeff Sutherland', tema:
'metodologías ágiles', ejemplares: 1 },
            { id: 'M6', titulo: 'Curso intensivo de Python', autor: 'Eric Matthes',
tema: 'programación', ejemplares: 3 },
            { id: 'M7', titulo: 'Sistemas Operativos Modernos', autor: 'AndrewTanenbaum', tema: 'sistemas', ejemplares: 1 },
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