import { screen } from '@testing-library/react'
import { ProtectedRoute } from '../src/components/ProtectedRoute'
import { renderWithAuth, renderAsAuthenticated } from './utils'

describe('ProtectedRoute', () => {
  test('muestra mensaje de login si no está autenticado', () => {
    renderWithAuth(
      <ProtectedRoute>
        <p>Contenido privado</p>
      </ProtectedRoute>
    )
    expect(screen.getByText('Inicia sesión para continuar')).toBeInTheDocument()
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
  })

  test('muestra el contenido si está autenticado', () => {
    renderAsAuthenticated(
      <ProtectedRoute>
        <p>Contenido privado</p>
      </ProtectedRoute>
    )
    expect(screen.getByText('Contenido privado')).toBeInTheDocument()
    expect(screen.queryByText('Inicia sesión para continuar')).not.toBeInTheDocument()
  })

  test('renderiza el nombre del usuario autenticado', () => {
    // TODO: crea un componente UserMenu que muestre el nombre del usuario
    // y testéalo con renderAsAuthenticated
  })
})
