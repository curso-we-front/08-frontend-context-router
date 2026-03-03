# 08 — Context y React Router en Tests

## Objetivo

Testear componentes que dependen de Context o de React Router, usando wrappers de render personalizados.

## El problema

Un componente que usa `useAuth()` o `useNavigate()` necesita sus providers para funcionar. Si haces render directamente, explota:

```
Error: useAuth must be used within AuthProvider
```

La solución: envolver el componente con los providers necesarios en el test.

## La solución: render customizado

```js
// tests/utils.jsx — un render especial para tus tests
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../src/context/AuthContext'

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        {ui}
      </AuthProvider>
    </MemoryRouter>
  )
}

// Uso en los tests:
renderWithProviders(<ProtectedRoute />, { route: '/dashboard' })
```

## Tareas

### Tarea 1 — Testear componentes con Context (`tests/AuthContext.test.jsx`)
```js
test('muestra el nombre del usuario autenticado', () => {
  renderWithProviders(<UserMenu />)
  // El AuthProvider empieza sin usuario (null)
  expect(screen.getByText(/iniciar sesión/i)).toBeInTheDocument()
})
```

### Tarea 2 — Mockear el valor del context
A veces necesitas un usuario específico en el context:
```js
// Wrapper con usuario pre-autenticado
function renderWithAuth(ui, user = mockUser) {
  return render(
    <AuthContext.Provider value={{ user, login: vi.fn(), logout: vi.fn(), isAuthenticated: true }}>
      {ui}
    </AuthContext.Provider>
  )
}
```

### Tarea 3 — React Router (`tests/Navigation.test.jsx`)
```js
test('redirige a /login si no está autenticado', async () => {
  renderWithProviders(<ProtectedRoute />, { route: '/dashboard' })
  // MemoryRouter no cambia la URL real — usa screen para verificar
  await screen.findByText('Inicia sesión para continuar')
})

test('renderiza el contenido si está autenticado', () => {
  renderWithAuth(<ProtectedRoute><p>Contenido privado</p></ProtectedRoute>)
  expect(screen.getByText('Contenido privado')).toBeInTheDocument()
})
```

### Tarea 4 — Testear navegación
```js
test('el link "Artículos" navega a /articles', async () => {
  const user = userEvent.setup()
  renderWithProviders(<NavBar />)

  await user.click(screen.getByRole('link', { name: /artículos/i }))
  // Con MemoryRouter puedes verificar que el contenido de la nueva ruta se renderiza
})
```

## Estructura esperada

```
08-frontend-context-router/
├── src/
│   ├── context/
│   │   └── AuthContext.jsx
│   └── components/
│       ├── UserMenu.jsx
│       ├── NavBar.jsx
│       └── ProtectedRoute.jsx
├── tests/
│   ├── utils.jsx          ← render customizado con providers
│   ├── AuthContext.test.jsx
│   └── Navigation.test.jsx
├── vite.config.js
└── package.json
```

## Criterios de evaluación

- [ ] El render customizado centraliza los providers — no se repiten en cada test
- [ ] Los tests de rutas protegidas cubren el caso autenticado y el no autenticado
- [ ] El context se mockea con un valor concreto cuando se necesita un usuario específico
- [ ] No hay `window.location` en los tests — todo se verifica por lo que se renderiza
