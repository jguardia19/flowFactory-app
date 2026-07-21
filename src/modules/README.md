# modules/ — reserva Fase 2

Esta carpeta alojará **módulos de dominio** (feature-based) en una fase posterior.

Ejemplo futuro:

```
modules/
  despacho/
    pages/
    components/
    stores/
    index.js
  pedidos/
    ...
```

## Fase actual (1)

La app usa:

- `src/core/` — auth, HTTP, WebSocket
- `src/shared/` — UI y utilidades transversales
- `src/pages/`, `src/components/`, `src/stores/` — dominio aún en estructura legacy

## Piloto sugerido (Fase 2)

Migrar primero **despacho** o **pedidos** completo a `modules/`, actualizar rutas e imports, y usar ese patrón para el resto.
