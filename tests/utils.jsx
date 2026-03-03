import { render } from '@testing-library/react'
import { AuthContext } from '../src/context/AuthContext'
import { AuthProvider } from '../src/context/AuthContext'

export const mockUser = {
  id: 1,
  name: 'Ana García',
  email: 'ana@test.com',
  role: 'admin',
}

/**
 * Render con AuthProvider real (usuario null por defecto).
 * Para el caso "usuario no autenticado".
 */
export function renderWithAuth(ui) {
  return render(<AuthProvider>{ui}</AuthProvider>)
}

/**
 * Render con un usuario ya autenticado en el context.
 * Para el caso "usuario autenticado" sin tener que hacer login en el test.
 */
export function renderAsAuthenticated(ui, user = mockUser) {
  const value = {
    user,
    login: vi.fn(),
    logout: vi.fn(),
    isAuthenticated: true,
  }
  return render(
    <AuthContext.Provider value={value}>
      {ui}
    </AuthContext.Provider>
  )
}
