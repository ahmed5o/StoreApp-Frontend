# StoreApp frontend architecture

## Overview

The frontend is a React and TypeScript single-page application. The app layer composes providers, the shared shell, and feature routes. Features own their UI, stateful hooks, API services, request/response types, and route definitions. Shared code contains reusable primitives and cross-feature helpers. API request configuration and endpoint paths are centralized under `src/api`.

## Source layout

```text
src/
  main.tsx
  app/
    App.tsx
    providers/AppProviders.tsx
    layout/{RootLayout,Header,Footer}.tsx
    routing/{AppRouter,NotFoundPage}.tsx
  api/{apiClient,api-endpoints}.ts
  features/
    auth/       # auth provider/context, auth hooks/forms, guards, routes, types
    home/       # home route, sections, static data and presentation types
    products/   # catalog pages, product components, hook/service/types/utils
    categories/ # category pages, service, request/response types
    cart/       # cart page, service, request/response types
    checkout/   # checkout page and route
    orders/     # order pages, hook, service, request/response types
    users/      # profile page, hooks, service and request/response types
    admin/      # admin pages, dashboard hook, audit/delivery services and types
  shared/
    components/{ui,feedback}/
    hooks/
    lib/
    types/
```

Each routable feature exports its route objects from `routes.tsx` and exposes its public API through `index.ts`. The app's `AppRouter` combines those route exports under `RootLayout`. Audit and delivery API code lives under `admin` because the current UI uses these capabilities only from admin screens.

## Providers and shell

`main.tsx` creates the React root, loads global styles, and applies `StrictMode` once. `App.tsx` renders the router. `RootLayout` is rendered inside the router context and wraps the application shell in `AppProviders`; this placement is required because `AuthProvider` uses router navigation. `AppProviders` currently composes `AuthProvider`.

The auth provider stores credentials and user information in local storage, initializes auth state on mount, and exposes state through `useAuth`. Feature services receive access tokens explicitly. The route guards remain in the auth feature because they implement authentication and role checks.

## Routing and access

Feature route definitions preserve the existing URL paths: `/`, `/login`, `/register`, `/products`, `/products/:id`, `/categories`, `/categories/:id`, `/cart`, `/checkout`, `/orders`, `/orders/:id`, `/profile`, and `/admin/*`.

Login and registration use `PublicRoute`. Admin routes use `AdminOnlyRoute`. The current customer route group does not use `ProtectedRoute`; this organization preserves that behavior.

## API and data flow

Feature pages and hooks call feature services. Services build requests using centralized endpoint constants from `api-endpoints.ts` and the shared Axios instance and response/error handling from `apiClient.ts`. Request and response DTOs live in each feature's `types/requests` and `types/responses` folders where applicable. Generic API response and pagination types live under `shared/types`.

Server data is held in page or hook state. There is no global query cache. Auth is the shared application state; other feature data is fetched and updated by the feature that uses it.

The API base URL is `VITE_API_BASE_URL` when configured. In Vite development the client uses a relative base URL so `/api` requests pass through the Vite proxy. In production it defaults to `https://ahmedweb.runasp.net`.
