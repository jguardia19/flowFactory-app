# Guía: Desplegar tu SPA de **Quasar/Vue** en **Laragon (Windows)** con dominio local **`convertidora`** (sin `.test`)

> Este README te lleva de cero a que tu app funcione en `http://convertidora/` (y opcionalmente `https://convertidora/`), con fallback de SPA y el `.htaccess` correcto.

---

## 0) Requisitos

- **Laragon** instalado (Apache + MySQL).
- Tu proyecto Quasar listo para build.
- Editor con permisos de **Administrador** para editar `hosts` y archivos de configuración de Apache.

---

## 1) Build de la app (modo SPA)

En la carpeta del proyecto:

```bash
npm i
quasar clean
quasar build -m spa
```

Asegúrate en `quasar.config.*`:

```js
export default defineConfig({
  // ...
  build: {
    publicPath: '/', // servir en la raíz del dominio
  },
})
```

El build quedará en `dist/spa/`.

---

## 2) Copiar el build a Laragon

Crea la carpeta del sitio (si no existe):

```
C:\laragon\www\convertidora\
```

Copia **todo** el contenido de `dist/spa/` dentro de `C:\laragon\www\convertidora\`.

> El archivo **index.html** debe quedar directamente dentro de `convertidora\`.

---

## 3) Resolver el dominio local (sin `.test`)

Edita **como Administrador** el archivo:

```
C:\Windows\System32\drivers\etc\hosts
```

Agrega:

```
127.0.0.1  convertidora
::1        convertidora
```

Guarda.

> Si usabas “Auto virtual hosts” con `.test`, puedes dejarlo activo para otros proyectos; aquí haremos un vhost manual.

---

## 4) VHost **HTTP** (puerto 80)

Crea el archivo:

```
C:\laragon\etc\apache2\sites-enabled\convertidora.conf
```

Contenido:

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

Verifica en `C:\laragon\bin\apache\httpd.conf` que estén activos:

```apache
LoadModule rewrite_module modules/mod_rewrite.so
```

---

## 5) **.htaccess** (fallback SPA + fix de MIME)

Crea/edita:

```
C:\laragon\www\convertidora\.htaccess
```

Contenido (¡copiar tal cual!):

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

> Esta sección evita el error **“Failed to load module script… MIME type 'text/html'”**.

---

## 6) Reiniciar servicios y probar

- En Laragon → **Restart** (o reinicia **Apache**).
- Abre **http://convertidora/**  
  (Si el navegador intenta buscar, escribe el esquema `http://`).

---

## 7) (Opcional) Habilitar **HTTPS** en `https://convertidora/`

1. Activa SSL en Apache (Laragon):  
   **Menu → Apache → SSL → Enable SSL**.

2. Crea un certificado local con **mkcert** (incluido en Laragon):
   ```bash
   mkcert -install
   mkcert convertidora
   ```
   Mueve los archivos generados (`convertidora.pem` y `convertidora-key.pem`) a:
   ```
   C:\laragon\etc\ssl\
   ```
   (Si quieres, renómbralos a `convertidora.crt` y `convertidora.key`.)

3. Asegura que Apache escuche 443:  
   En `httpd.conf`:
   ```apache
   LoadModule ssl_module modules/mod_ssl.so
   Include conf/extra/httpd-ssl.conf
   ```
   En `httpd-ssl.conf` debe existir:
   ```apache
   Listen 443
   ```

4. Crea el vhost SSL:

   ```
   C:\laragon\etc\apache2\sites-enabled\convertidora-ssl.conf
   ```

   ```apache
   <VirtualHost *:443>
     ServerName convertidora
     DocumentRoot "C:/laragon/www/convertidora"

     <Directory "C:/laragon/www/convertidora">
       AllowOverride All
       Require all granted
     </Directory>

     SSLEngine on
     SSLCertificateFile    "C:/laragon/etc/ssl/convertidora.crt"   # o .pem
     SSLCertificateKeyFile "C:/laragon/etc/ssl/convertidora.key"   # o -key.pem
   </VirtualHost>
   ```

5. Reinicia **Apache** y abre **https://convertidora/**.  
   Si usabas PWA, borra SW viejo: DevTools → Application → Clear storage.

---

## 8) (Opcional) Proxy `/api` hacia tu backend

Si tu API vive en otro vhost (por ejemplo `api.local`) y quieres evitar CORS:

En `convertidora.conf` (o `convertidora-ssl.conf` si sirve por HTTPS):

```apache
# coloca estas líneas dentro del VirtualHost
ProxyPreserveHost On
ProxyPass        /api http://api.local/
ProxyPassReverse /api http://api.local/
```

Reinicia Apache y podrás llamar `https://convertidora/api/...`.

---

## 9) Verificaciones rápidas

- **Código fuente** del HTML: el `<script type="module" src="...">` debe apuntar a **/assets/**.
- **Logs**:
  - `C:\laragon\log\apache\convertidora-error.log`
  - `C:\laragon\log\apache\error.log`
- **Cache**: Ctrl+F5 o modo incógnito si ves comportamientos raros.
- **Puertos**: asegúrate de que IIS u otro servicio no use 80/443.

---

## 10) Problemas comunes (y solución)

- **Pantalla en blanco + MIME `text/html`** → `.htaccess` anterior con `Options -MultiViews` y reglas de rewrite.
- **404 al refrescar rutas** → falta el fallback de SPA en `.htaccess`.
- **No resuelve `convertidora`** → faltan entradas en `hosts`.
- **HTTPS error (SSL)** → generar cert con `mkcert` y configurar vhost `:443`.
- **Contenido mixto** → usa siempre `https://` en recursos cuando sirvas por HTTPS.

---

### Listo 🎉
Con esto tienes tu Quasar/Vue corriendo en **`http://convertidora/`** (y opcionalmente **`https://convertidora/`**) en Laragon, con fallback SPA y configuración lista para producción local.
