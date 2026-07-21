# App flowfactory Continental (flowFactory)

SPA empresarial para la gestión operativa de **FlowFactory**: producción, almacén, despacho, ventas, finanzas e inventario.

> Arquitectura detallada: ver **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

## Stack tecnológico

| Aspecto          | Tecnología                            |
| ---------------- | ------------------------------------- |
| Framework        | Vue 3 + Quasar 2                      |
| Build            | Vite (`@quasar/app-vite`)             |
| Estado           | Pinia (+ persistedstate selectivo)    |
| HTTP             | Axios + `utils/apiRequest` / `useApi` |
| Tiempo real      | WebSocket único (`websocketManager`)  |
| i18n             | vue-i18n (`es-ES`, `en-US`)           |
| PWA              | Workbox (`src-pwa/`)                  |
| Routing          | Vue Router (history) + guards por rol |
| Tests            | Vitest                                |
| Código de barras | vue3-barcode                          |

## Requisitos

- Node.js `^20`, `^18` o `^16`
- npm `>= 6.13.4`

## Inicio rápido

```bash
npm install
npm run dev      # quasar dev
npm run build    # quasar build
npm run lint
npm run format
npm test         # vitest
```

El servidor de desarrollo abre el navegador automáticamente (`quasar.config.js` → `devServer.open: true`).

## Configuración

### Variables de entorno

Copia `.env.example` y ajusta según tu entorno:

```env
VITE_API_URL=http://localhost/gearManager-api/public/api/
VITE_WS_URL=ws://localhost:8080
VITE_DEBUG_MODE=false
VITE_APP_NAME=FlowFactory
VITE_APP_VERSION=1.0.0
VITE_ENABLE_PWA=true
VITE_ENABLE_ANALYTICS=false
```

### Valores por defecto en `quasar.config.js`

| Variable     | Dev                                            | Prod                         |
| ------------ | ---------------------------------------------- | ---------------------------- |
| `API_URL`    | `http://localhost/gearManager-api/public/api/` | `http://192.168.10.101/api/` |
| `WS_URL`     | (según config)                                 | `ws://192.168.10.101:8081`   |
| `publicPath` | `/`                                            | `/`                          |
| Router mode  | `history`                                      | `history`                    |

## Estructura del proyecto

```
flowfactory-web/
├── public/
├── src/
│   ├── core/                  # Auth, HTTP, WebSocket
│   │   ├── auth/
│   │   ├── http/
│   │   └── websocket/
│   ├── shared/                # UI/utils/composables transversales
│   │   ├── ui/
│   │   ├── composables/
│   │   ├── utils/
│   │   └── stores/
│   ├── modules/               # Reserva feature-modules (Fase 2)
│   ├── boot/                  # Wrappers Quasar (axios thin, i18n, …)
│   ├── layouts/
│   ├── pages/
│   ├── components/            # Dominio (+ shims a shared/ui)
│   ├── stores/                # Dominio (+ shims login/notification)
│   ├── router/
│   ├── i18n/
│   └── test/
├── ARCHITECTURE.md
├── quasar.config.js
└── package.json
```

## Roles y rutas

Rutas protegidas: `meta.auth: true`. Sesión en `sessionStorage` vía `core/auth/authSession.js`. El guard valida autenticación **y** rol vs prefijo de URL.

| Prefijo            | Rol                 | Layout             |
| ------------------ | ------------------- | ------------------ |
| `/`                | Login               | LoginLayout        |
| `/Admin`           | Administrador       | MainLayout         |
| `/Operaciones`     | Operaciones         | MainLayout         |
| `/Vendedora`       | Vendedor/a          | MainLayout         |
| `/Almacen`         | Almacén             | MainLayout         |
| `/Produccion`      | Línea de producción | ProduccionLayout   |
| `/AlmacenDespacho` | Almacén despacho    | MainLayout         |
| `/Despacho`        | Despacho logístico  | DespachoLayout     |
| `/configuraciones` | Config del sistema  | MainLayout (Admin) |

Admin y Operaciones comparten rutas hijas vía `src/router/roleRouteFactory.js` (Admin añade módulos de finanzas).

### Módulos por rol (resumen)

- **Admin / Operaciones:** materia prima, productos, proveedores, líneas, andenes, carritos, vendedores, clientes, pedidos, inventario, control de salidas, etc.
- **Admin (solo):** ingresos, egresos, cuentas bancos, envío de dinero, historial caja chica, registro merma.
- **Vendedora:** clientes, pedidos, ventas, pedidos enviados.
- **Almacén:** control salidas, empaques, cargar productos, órdenes, carritos, inventario.
- **Configuraciones:** usuarios, tipos de usuario, módulos.

## Stores (Pinia)

| Store                                     | Propósito                            |
| ----------------------------------------- | ------------------------------------ |
| `login-store` (`core/auth`)               | Login / logout / hidratación         |
| `products-store`                          | Productos + WS                       |
| `orders-store`                            | Pedidos almacén                      |
| `admin-orders-store`                      | Pedidos admin                        |
| `orders-seller-store`                     | Pedidos vendedor                     |
| `despacho-orders-store`                   | Despacho                             |
| `ordenes-procesadas-store`                | Órdenes procesadas                   |
| `almacen-store`                           | Andenes / loading docks              |
| `cargo-cart-store`                        | Carritos                             |
| `notificationApp-store` (`shared/stores`) | Toasts e historial                   |
| `dark-mode-store` (`shared/stores`)       | Tema oscuro                          |
| `base-store`                              | Factory opcional (`createBaseStore`) |

Las listas en vivo **no** deben persistirse en localStorage (fuente = API/WS). Preferir persist solo para preferencias UI (p. ej. dark mode).

## Composables y utilidades clave

| Archivo                              | Función                          |
| ------------------------------------ | -------------------------------- |
| `core/auth/authSession.js`           | Token, rol, sesión, guards puros |
| `core/http/apiRequest.js`            | GET/POST usables en stores       |
| `core/http/apiClient.js`             | Instancia Axios + interceptors   |
| `shared/composables/useApi.js`       | HTTP en componentes              |
| `core/websocket/useWebSocketData.js` | Suscripción al WS compartido     |
| `core/websocket/websocketManager.js` | Una sola conexión WebSocket      |
| `shared/composables/useForm.js`      | Formularios / validación         |
| `shared/utils/validation.js`         | Reglas de validación             |

## Arquitectura (resumen)

SPA **híbrida** (`core/` + `shared/` + dominio legacy + `modules/` futuro):

1. **UI** — `pages` / `components` / `layouts`
2. **Estado de dominio** — Pinia en `stores/`
3. **Shared** — UI/composables/utils transversales
4. **Core** — auth, HTTP, WebSocket
5. **Backend** — REST API + WebSocket

Detalle, diagramas y convenciones: **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

## Despliegue en Laragon (Windows)

Guía para desplegar la SPA en **Laragon** con dominio local `http://flowFactory/`.

### Requisitos de despliegue

- Laragon instalado (Apache + MySQL)
- Permisos de **Administrador** para editar `hosts` y configuración de Apache

### 1. Build de la app

```bash
npm i
quasar clean
quasar build -m spa
```

Asegúrate en `quasar.config.js`:

```js
build: {
  publicPath: '/', // servir en la raíz del dominio
}
```

El build queda en `dist/spa/`.

### 2. Copiar el build a Laragon

Crea la carpeta del sitio:

```
C:\laragon\www\flowfactory\
```

Copia **todo** el contenido de `dist/spa/` dentro de esa carpeta. El archivo `index.html` debe quedar directamente en `flowfactory\`.

### 3. Resolver el dominio local

Edita como Administrador:

```
C:\Windows\System32\drivers\etc\hosts
```

Agrega:

```
127.0.0.1  flowfactory
::1        flowfactory
```

### 4. VirtualHost HTTP (puerto 80)

Crea `C:\laragon\etc\apache2\sites-enabled\flowfactoryconf`:

```apache
<VirtualHost *:80>
  ServerName flowfactory
  DocumentRoot "C:/laragon/www/flowfactory"

  <Directory "C:/laragon/www/flowfactory">
    AllowOverride All
    Require all granted
  </Directory>

  DirectoryIndex index.html
  ErrorLog  "C:/laragon/log/apache/flowfactory-error.log"
  CustomLog "C:/laragon/log/apache/flowfactory-access.log" combined
</VirtualHost>
```

Verifica en `C:\laragon\bin\apache\httpd.conf` que esté activo:

```apache
LoadModule rewrite_module modules/mod_rewrite.so
```

### 5. `.htaccess` (fallback SPA)

Crea `C:\laragon\www\flowfactory\.htaccess`:

```apache
# Evita que Apache "negocie" index.hash.js como index.html
Options -MultiViews

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Sirve archivos y carpetas reales
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # (Opcional) nunca reescribir assets del build
  RewriteRule ^assets/ - [L]

  # Fallback de SPA (todas las rutas van a index.html)
  RewriteRule . /index.html [L]
</IfModule>
```

### 6. Reiniciar y probar

- En Laragon → **Restart** (o reinicia Apache)
- Abre **http://flowfactory/**

### 7. HTTPS (opcional)

1. Activa SSL en Laragon: **Menu → Apache → SSL → Enable SSL**
2. Genera certificado con mkcert:
   ```bash
   mkcert -install
   mkcert flowfactory
   ```
3. Mueve los archivos a `C:\laragon\etc\ssl\`
4. Crea `flowfactory-ssl.conf` con el VirtualHost en puerto 443
5. Reinicia Apache y abre **https://flowfactory/**

### 8. Proxy `/api` (opcional)

Para evitar CORS si la API vive en otro vhost:

```apache
ProxyPreserveHost On
ProxyPass        /api http://api.local/
ProxyPassReverse /api http://api.local/
```

### Problemas comunes

| Problema                              | Solución                                            |
| ------------------------------------- | --------------------------------------------------- |
| Pantalla en blanco + MIME `text/html` | Verificar `.htaccess` con `Options -MultiViews`     |
| 404 al refrescar rutas                | Falta fallback SPA en `.htaccess`                   |
| No resuelve `flowfactory`             | Faltan entradas en `hosts`                          |
| HTTPS error (SSL)                     | Generar cert con `mkcert` y configurar vhost `:443` |
| Contenido mixto                       | Usar siempre `https://` en recursos                 |

**Logs:** `C:\laragon\log\apache\flowfactory-error.log`

## Scripts disponibles

| Comando              | Descripción                   |
| -------------------- | ----------------------------- |
| `npm run dev`        | Servidor de desarrollo Quasar |
| `npm run build`      | Build de producción           |
| `npm run lint`       | ESLint en `.js` y `.vue`      |
| `npm run format`     | Prettier                      |
| `npm test`           | Tests unitarios (Vitest)      |
| `npm run test:watch` | Vitest en modo watch          |

## Autor

Jose Guardia — jguardia19@gmail.com
