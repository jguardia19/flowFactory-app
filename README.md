# App Convertidora Continental

SPA empresarial para la gestión operativa de **Convertidora Continental**: producción, almacén, despacho, ventas, finanzas e inventario.

## Stack tecnológico

| Aspecto          | Tecnología                            |
| ---------------- | ------------------------------------- |
| Framework        | Vue 3 + Quasar 2                      |
| Build            | Vite (`@quasar/app-vite`)             |
| Estado           | Pinia + `pinia-plugin-persistedstate` |
| HTTP             | Axios                                 |
| i18n             | vue-i18n (es-ES, en-US, zh-CN)        |
| PWA              | Workbox (`src-pwa/`)                  |
| Routing          | Vue Router (history mode)             |
| Código de barras | vue3-barcode                          |

## Requisitos

- Node.js `^20`, `^18` o `^16`
- npm `>= 6.13.4`

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción (SPA)
npm run build

# Lint y formato
npm run lint
npm run format
```

El servidor de desarrollo abre el navegador automáticamente (`quasar.config.js` → `devServer.open: true`).

## Configuración

### Variables de entorno

Copia `.env.example` y ajusta según tu entorno:

```env
VITE_API_URL=http://localhost/gearManager-api/public/api/
VITE_WS_URL=ws://localhost:8080
VITE_DEBUG_MODE=false
VITE_APP_NAME=Convertidora Continental
VITE_APP_VERSION=1.0.0
VITE_ENABLE_PWA=true
VITE_ENABLE_ANALYTICS=false
```

### Valores por defecto en `quasar.config.js`

| Variable     | Valor por defecto            |
| ------------ | ---------------------------- |
| `API_URL`    | `http://192.168.10.101/api/` |
| `WS_URL`     | `ws://192.168.10.101:8081`   |
| `publicPath` | `/`                          |
| Router mode  | `history`                    |

## Estructura del proyecto

```
app_convertidora_continental/
├── public/                         # Assets estáticos (logos, iconos PWA)
├── src/                            # Código fuente principal
│   ├── boot/                       # Inicialización al arrancar la app
│   │   ├── axios.js                # Cliente HTTP + interceptors
│   │   ├── i18n.js                 # Internacionalización
│   │   ├── directives.js           # Directivas globales
│   │   └── dark-mode.js            # Modo oscuro
│   ├── layouts/                    # Shells por rol/contexto
│   │   ├── LoginLayout.vue
│   │   ├── MainLayout.vue          # Admin, Operaciones, Almacén, etc.
│   │   ├── ProduccionLayout.vue
│   │   └── DespachoLayout.vue
│   ├── pages/                      # Vistas por ruta (~54 páginas)
│   │   ├── almacen/                # Módulo almacén
│   │   ├── configuration/          # Usuarios, tipos, módulos
│   │   ├── despacho/               # Despacho y detalle
│   │   └── *.vue                   # Páginas raíz
│   ├── components/                 # UI por dominio de negocio (~30 módulos)
│   │   ├── base/                   # BaseModal, etc.
│   │   ├── elements/               # notificationApp, etc.
│   │   ├── skeleton/               # Loaders
│   │   ├── MateriaPrima/
│   │   ├── Productos/
│   │   ├── Pedidos/
│   │   ├── Proveedores/
│   │   ├── Vendedores/
│   │   ├── Ingresos-Egresos/
│   │   ├── CajaChica/
│   │   ├── Despacho/
│   │   ├── andenes/
│   │   ├── carritos/
│   │   └── ... (más módulos)
│   ├── stores/                     # Pinia stores
│   ├── composables/                # Lógica reutilizable
│   ├── router/                     # routes.js + index.js
│   ├── utils/                      # errorHandler, validation
│   ├── directives/                 # v-focus
│   ├── i18n/                       # es-ES, en-US, zh-CN
│   ├── css/                        # Estilos globales + design tokens
│   └── assets/                     # Imágenes, SVG, GIF
├── src-pwa/                        # Service worker y manifest PWA
├── quasar.config.js                # Config Quasar (API, WS, build)
├── package.json
├── jsconfig.json
└── .env.example
```

## Roles y rutas

La app está organizada por **prefijos de rol** en la URL. Todas las rutas protegidas requieren autenticación (`meta.auth: true`).

| Prefijo            | Rol                 | Layout           |
| ------------------ | ------------------- | ---------------- |
| `/`                | Login               | LoginLayout      |
| `/Admin`           | Administrador       | MainLayout       |
| `/Operaciones`     | Operaciones         | MainLayout       |
| `/Vendedora`       | Vendedor/a          | MainLayout       |
| `/Almacen`         | Almacén             | MainLayout       |
| `/Produccion`      | Línea de producción | ProduccionLayout |
| `/AlmacenDespacho` | Almacén despacho    | MainLayout       |
| `/Despacho`        | Despacho logístico  | DespachoLayout   |
| `/configuraciones` | Config del sistema  | MainLayout       |

### Módulos por rol

**Admin / Operaciones**

- Materia prima, productos, producto final
- Proveedores, líneas de producción
- Andenes, carritos, camiones, servicio de transporte
- Vendedores, clientes, pedidos, ventas
- Procesar órdenes, pedidos enviados/creados
- Inventario de productos, inventario Horizon
- Historial de traslados, registro de merma
- Control de salidas, cargar productos, bolsas/empaques
- Marcas, colores

**Admin (solo finanzas)**

- Ingresos, egresos
- Cuentas bancos, envío de dinero (cuentas Supernova)
- Historial de caja chica

**Vendedora**

- Clientes, pedidos, ventas, pedidos enviados

**Almacén**

- Control de salidas, bolsas/empaques, cargar productos
- Órdenes de pedidos, carritos, inventario, pedidos enviados

**Configuraciones**

- Usuarios, tipos de usuario, módulos

## Stores (Pinia)

| Store                      | Propósito              |
| -------------------------- | ---------------------- |
| `login-store`              | Autenticación y sesión |
| `base-store`               | Store base compartido  |
| `products-store`           | Productos              |
| `orders-store`             | Pedidos generales      |
| `admin-orders-store`       | Pedidos admin          |
| `orders-seller-store`      | Pedidos vendedor       |
| `despacho-orders-store`    | Pedidos despacho       |
| `ordenes-procesadas-store` | Órdenes procesadas     |
| `almacen-store`            | Almacén                |
| `almacen-store-websocket`  | Almacén en tiempo real |
| `cargo-cart-store`         | Carritos de carga      |
| `websocket-store`          | WebSocket global       |
| `notificationApp-store`    | Notificaciones         |
| `dark-mode-store`          | Tema oscuro            |

Los stores usan `pinia-plugin-persistedstate` para persistir estado en localStorage.

## Composables y utilidades

| Archivo                   | Función               |
| ------------------------- | --------------------- |
| `useApi.js`               | Llamadas API          |
| `useForm.js`              | Manejo de formularios |
| `useFilterData.js`        | Filtrado de datos     |
| `useFechData.js`          | Fetch de datos        |
| `useEmailAvailability.js` | Validación de email   |
| `useWebSocketData.js`     | Datos en tiempo real  |
| `errorHandler.js`         | Manejo de errores     |
| `validation.js`           | Validaciones          |

## Arquitectura

```
┌─────────────────────────────────────────────────┐
│  UI Layer                                       │
│  pages/ → components/ → layouts/                │
├─────────────────────────────────────────────────┤
│  Logic Layer                                    │
│  stores/ (Pinia) + composables/ + utils/        │
├─────────────────────────────────────────────────┤
│  Infrastructure                                 │
│  router/ + boot/ (axios, i18n) + src-pwa/       │
├─────────────────────────────────────────────────┤
│  Backend                                        │
│  REST API + WebSocket                           │
└─────────────────────────────────────────────────┘
```

## Despliegue en Laragon (Windows)

Guía para desplegar la SPA en **Laragon** con dominio local `http://convertidora/`.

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
C:\laragon\www\convertidora\
```

Copia **todo** el contenido de `dist/spa/` dentro de esa carpeta. El archivo `index.html` debe quedar directamente en `convertidora\`.

### 3. Resolver el dominio local

Edita como Administrador:

```
C:\Windows\System32\drivers\etc\hosts
```

Agrega:

```
127.0.0.1  convertidora
::1        convertidora
```

### 4. VirtualHost HTTP (puerto 80)

Crea `C:\laragon\etc\apache2\sites-enabled\convertidora.conf`:

```apache
<VirtualHost *:80>
  ServerName convertidora
  DocumentRoot "C:/laragon/www/convertidora"

  <Directory "C:/laragon/www/convertidora">
    AllowOverride All
    Require all granted
  </Directory>

  DirectoryIndex index.html
  ErrorLog  "C:/laragon/log/apache/convertidora-error.log"
  CustomLog "C:/laragon/log/apache/convertidora-access.log" combined
</VirtualHost>
```

Verifica en `C:\laragon\bin\apache\httpd.conf` que esté activo:

```apache
LoadModule rewrite_module modules/mod_rewrite.so
```

### 5. `.htaccess` (fallback SPA)

Crea `C:\laragon\www\convertidora\.htaccess`:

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
- Abre **http://convertidora/**

### 7. HTTPS (opcional)

1. Activa SSL en Laragon: **Menu → Apache → SSL → Enable SSL**
2. Genera certificado con mkcert:
   ```bash
   mkcert -install
   mkcert convertidora
   ```
3. Mueve los archivos a `C:\laragon\etc\ssl\`
4. Crea `convertidora-ssl.conf` con el VirtualHost en puerto 443
5. Reinicia Apache y abre **https://convertidora/**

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
| No resuelve `convertidora`            | Faltan entradas en `hosts`                          |
| HTTPS error (SSL)                     | Generar cert con `mkcert` y configurar vhost `:443` |
| Contenido mixto                       | Usar siempre `https://` en recursos                 |

**Logs:** `C:\laragon\log\apache\convertidora-error.log`

## Scripts disponibles

| Comando          | Descripción                       |
| ---------------- | --------------------------------- |
| `npm run dev`    | Servidor de desarrollo Quasar     |
| `npm run build`  | Build de producción               |
| `npm run lint`   | ESLint en `.js` y `.vue`          |
| `npm run format` | Prettier en archivos del proyecto |

## Autor

Jose Guardia — jguardia19@gmail.com
