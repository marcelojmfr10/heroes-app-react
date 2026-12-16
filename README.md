# 07-heroes-spa

SPA de héroes Marvel/DC con login simulado y rutas privadas.

## Stack

- React 19.3.1
- TypeScript 6.0.3
- Vite 6.2.0
- React Router 7.3.0
- Jest 29.7.0

## Arquitectura

- Feature-first; sesión en `AuthProvider` (localStorage); datos locales.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/auth/` | Context + reducer de sesión, LoginPage |
| `src/heroes/` | Páginas, componentes, helpers, datos, rutas |
| `src/router/` | AppRouter, PrivateRoute, PublicRoute |
| `src/ui/` | NavBar |

## Puesta en marcha

```bash
yarn install
yarn dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `tsc && vite build` |
| `yarn typecheck` | `tsc` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |
