# Arquitectura — flowFactory / Convertidora Continental

Documento de arquitectura de la SPA. Complementa el [README.md](./README.md).

## 1. Estilo arquitectónico

La aplicación sigue una **arquitectura híbrida** (Vue 3 / Quasar):

| Qué es | Qué no es |
| ------ | --------- |
| `core/` + `shared/` + dominio en pages/components/stores | Clean Architecture / hexagonal formal |
| Capas UI → estado → core/shared → backend | Microfrontends |
| `modules/` reservado para features (Fase 2) | Big-bang feature-folders ya completo |

Es una arquitectura **pragmática**: límites claros en infra (`core`) y transversal (`shared`), sin capa de use-cases tipada.

---

## 2. Diagrama de capas

```
┌──────────────────────────────────────────────────────────────┐
│  PRESENTACIÓN                                                │
│  layouts/ → pages/ → components/{dominio}/                   │
├──────────────────────────────────────────────────────────────┤
│  ESTADO DE DOMINIO                                           │
│  stores/ (pedidos, productos, despacho, almacén…)            │
├──────────────────────────────────────────────────────────────┤
│  SHARED                                                      │
│  shared/ui · shared/composables · shared/utils               │
│  shared/stores (notification, dark-mode)                     │
├──────────────────────────────────────────────────────────────┤
│  CORE                                                        │
│  core/auth · core/http · core/websocket                      │
├──────────────────────────────────────────────────────────────┤
│  BOOT / ROUTER / PWA                                         │
│  boot/axios (thin) · router/ · src-pwa/                      │
├──────────────────────────────────────────────────────────────┤
│  EXTERNO                                                     │
│  REST API (API_URL)  ·  WebSocket (WS_URL)                   │
└──────────────────────────────────────────────────────────────┘
```

### Árbol `core/` / `shared/` / `modules/`

```
src/core/
  auth/          authSession.js, login-store.js
  http/          apiClient.js, apiRequest.js
  websocket/     websocketManager.js, useWebSocketData.js
src/shared/
  ui/            BaseModal, notificationApp, EssentialLink, …
  composables/   useApi, useForm, useFilterData, …
  utils/         validation, errorHandler, filterMoney/Date
  stores/        notificationApp-store, dark-mode-store
src/modules/     (reserva Fase 2 — ver modules/README.md)
```

Las rutas antiguas (`src/utils/authSession`, `src/services/websocketManager`, etc.) son **shims** que reexportan hacia `core/` / `shared/`.

### Flujo de dependencias (regla)

- **UI** puede usar stores de dominio, `shared/` y `core/`.
- **Stores de dominio** usan `core/http` y `core/websocket` (no layouts).
- **core/auth** y **core/websocket** no dependen de pages.
- **apiClient** lee el token desde `authSession`; en 401 limpia sesión y desconecta WS.

---

## 3. Autenticación y autorización

### Fuente de verdad de sesión

`src/core/auth/authSession.js` — `sessionStorage`:

- `token`, `rol`, `autenticado`
- perfil mínimo: `id_user`, `id_type`, `user`, `nameUser`, `lastName`

### Login

1. `core/auth/login-store.setLogin` → `POST convertidora/auth`
2. `setAuthSession(...)`
3. `wsManager.connect()`
4. Navegación al home del rol (`getHomeRouteForRol`)

### HTTP

`src/core/http/apiClient.js` (+ registro Quasar en `boot/axios.js`):

- Request: `Authorization: Bearer <token>` desde `getToken()`
- Response 401 (excepto auth): `wsManager.disconnect()` + `clearAuthSession()` + redirect a `/`

### Guard de rutas

`src/router/index.js` + `resolveAuthNavigation` (testeable):

1. Hidratar Pinia desde sesión (`hydrateFromSession`)
2. Ruta con `meta.auth` sin sesión → login
3. Rol no autorizado para el prefijo de path → home del rol
4. Usuario autenticado en `/` → home del rol

### Mapa rol → prefijos permitidos

| Rol             | Prefijos                     |
| --------------- | ---------------------------- |
| Admin           | `/Admin`, `/configuraciones` |
| Operaciones     | `/Operaciones`               |
| Vendedora       | `/Vendedora`                 |
| Almacen         | `/Almacen`                   |
| Produccion      | `/Produccion`                |
| AlmacenDespacho | `/AlmacenDespacho`           |
| Despacho        | `/Despacho`                  |

---

## 4. Routing

- Definición: `src/router/routes.js`
- Factory Admin/Operaciones: `src/router/roleRouteFactory.js`
  - Rutas hijas compartidas (misma page, distinto `name`/`path` prefix)
  - Extras solo Admin (finanzas, merma, etc.)
- Lazy loading: `() => import('pages/...')`
- Meta estándar: `{ auth: true }`

Las mismas páginas se reutilizan entre roles; el menú se arma con `rolModules/{id_type}` y el prefijo `/${rol}`.

---

## 5. Estado (Pinia)

Stores por **dominio operativo**, no por pantalla:

| Store                                                                | Dominio           |
| -------------------------------------------------------------------- | ----------------- |
| `login-store`                                                        | Sesión            |
| `orders-*` / `admin-orders` / `orders-seller` / `ordenes-procesadas` | Pedidos           |
| `despacho-orders-store`                                              | Despacho          |
| `products-store`                                                     | Productos         |
| `almacen-store`                                                      | Andenes / docks   |
| `cargo-cart-store`                                                   | Carritos          |
| `notificationApp-store`                                              | UX notificaciones |
| `dark-mode-store`                                                    | Preferencia UI    |

### Persistencia

- **Sí:** preferencias (dark mode), historial corto de notificaciones si se desea.
- **No:** listados vivos alimentados por API/WS (evita datos stale tras F5).

---

## 6. HTTP y errores

| Pieza | Uso |
| ----- | --- |
| `core/http/apiClient` | Instancia `api`, interceptors |
| `core/http/apiRequest` | `apiGet` / `apiSend` + notify |
| `shared/composables/useApi` | HTTP en setup de componentes |
| `boot/axios` | Thin: expone `$api` / `$axios` |

Preferir estos helpers frente a `try/catch` + `console.log` en cada página.

Notificaciones de éxito/error: `shared/stores/notificationApp-store` (también usadas por el WS).

---

## 7. WebSocket

**Una sola conexión** en toda la app: `src/core/websocket/websocketManager.js`.

```
Layout / login ──connect()──► wsManager ◄──subscribe── useWebSocketData (por store)
                                    │
                                    ├── parse JSON
                                    ├── notify (si no es type=connection)
                                    └── avisa a listeners → cada store refresca su apiUrl
```

- Reconnect con backoff exponencial y tope de intentos.
- `disconnect()` en logout y 401 (limpia listeners).
- Stores **no** abren sockets propios; solo se suscriben vía `useWebSocketData`.

---

## 8. Organización por dominio (UI)

```
components/
  Pedidos/          modales y piezas de pedidos
  Productos/
  MateriaPrima/
  ControlSalidas/
  Despacho/
  Ingresos-Egresos/
  ...
  base/             BaseModal y primitivos
  elements/         notificationApp, etc.
```

Convenciones:

- Modales: `modal*.vue` dentro del dominio.
- Páginas delgadas idealmente: orquestan stores + composables; la lógica pesada sale a `composables/` (ej. `useControlSalidasData`).
- Modal base: `components/base/BaseModal.vue`.

---

## 9. Layouts por contexto

| Layout             | Quién lo usa                                                             |
| ------------------ | ------------------------------------------------------------------------ |
| `LoginLayout`      | Login                                                                    |
| `MainLayout`       | Admin, Operaciones, Vendedora, Almacén, AlmacenDespacho, configuraciones |
| `ProduccionLayout` | Producción                                                               |
| `DespachoLayout`   | Despacho                                                                 |

Los layouts autenticados llaman `wsManager.connect()` al montar si hay sesión.

---

## 10. Arranque (boot)

Orden típico Quasar (`quasar.config.js` → `boot`):

1. `i18n`
2. `axios` (cliente HTTP global)
3. `directives`
4. `dark-mode` (opcional según registro en config)

Pinia se crea en `stores/index.js` con plugin de persistencia.

---

## 11. Testing

- Runner: **Vitest** (`npm test`)
- Cobertura actual enfocada en piezas críticas:
  - `core/auth/authSession.spec.js` — sesión y `resolveAuthNavigation`
  - `router/roleRouteFactory.spec.js` — factory Admin/Operaciones

Prioridad de nuevos tests: auth, guards, apiRequest, websocketManager (unitario con mocks).

---

## 12. Decisiones y deuda conocida

### Decisiones vigentes

1. Sesión en **sessionStorage** (no `localStorage.auth_token`).
2. Un **WebSocket** compartido.
3. Rutas Admin/Operaciones vía **factory**.
4. HTTP de dominio vía **apiRequest / useApi** + notification store.

### Deuda / evolución

- Migrar páginas legacy que aún usan `api` + `console.log` directo.
- Seguir extrayendo lógica de páginas grandes a composables.
- Tipado gradual (hoy JS + `jsconfig.json`; candidatos: `authSession`, `apiRequest`, stores).
- Endurecer ESLint por carpetas limpias sin saturar el legacy.

---

## 13. Mapa rápido “dónde tocar”

| Quiero… | Empieza en… |
| ------------------------------ | ---------------------------------------------------------------- |
| Cambiar login / logout / token | `core/auth/login-store.js`, `core/auth/authSession.js`, `core/http/apiClient.js` |
| Añadir ruta Admin/Operaciones | `router/roleRouteFactory.js` |
| Añadir ruta de otro rol | `router/routes.js` |
| Nuevo listado con tiempo real | store Pinia + `core/websocket/useWebSocketData` + página |
| Llamada API reutilizable | `core/http/apiRequest.js` o `shared/composables/useApi.js` |
| Notificación toast | `shared/stores/notificationApp-store` |
| UI compartida | `shared/ui/` |
| Control de salidas | `pages/almacen/ControlSalidasPage.vue` + `useControlSalidasData` |
| Despacho | `pages/despacho/` + `despacho-orders-store` |
| Migrar dominio a modules | `src/modules/README.md` (Fase 2) |

---

## 14. Diagrama de secuencia (login → pantalla)

```
Usuario → LoginPage → login-store → API /auth
                         ↓
                   authSession.set
                         ↓
                   wsManager.connect
                         ↓
                   router → /{Rol}/…
                         ↓
                   Layout → menú rolModules
                         ↓
                   Page → store.connect / apiGet
```

---

_Última actualización: reestructuración híbrida Fase 1 (`core/` + `shared/`)._
