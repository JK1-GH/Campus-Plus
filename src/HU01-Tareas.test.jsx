import { render, screen } from '@testing-library/react'
import App from './App.jsx'
describe('HU-01 Tareas', () => {
    it('Muestra actividades pendientes', () => {
        render(<App hoy="2026-11-18" />)
        expect(screen.getByText('Ingenieria de Software')).toBeTruthy()
        expect(screen.getByText('Entrega: 23/11/2026')).toBeTruthy()
        expect(screen.getByText('Redes de Computadoras')).toBeTruthy()
        expect(screen.getByText('Programación Web')).toBeTruthy()
    })
    it('No muestra las tareas de otras personas', () => {
        render(<App hoy="2026-11-18" />)
        expect(screen.queryByText('Metodologias Aguiles')).toBeNull()
    })
})