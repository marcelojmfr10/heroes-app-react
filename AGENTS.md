# AGENTS.md — 07-heroes-spa

SPA de héroes Marvel/DC con login simulado y rutas privadas.

## Stack

- React 19.3.1
- Vite 6.2.0
- React Router 7.3.0
- Jest 29.7.0

## Comandos

Gestor de paquetes: `yarn`.

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `vite build` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/auth/` | Context + reducer de sesión, LoginPage |
| `src/heroes/` | Páginas, componentes, helpers, datos, rutas |
| `src/router/` | AppRouter, PrivateRoute, PublicRoute |
| `src/ui/` | NavBar |

## Arquitectura

- Feature-first; sesión en `AuthProvider` (localStorage); datos locales.

## Convenciones

- JSX en JavaScript, componentes funcionales con named exports.
- Tests con Jest + Testing Library en `tests/` replicando `src/`.
- Cada módulo exporta por `index.js`.

Más detalle en [README.md](./README.md).
