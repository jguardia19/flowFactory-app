/**
 * Factory de rutas hijas compartidas entre roles (Admin / Operaciones).
 */

const authMeta = { auth: true };

const SHARED_CHILDREN = [
  {
    path: "",
    nameSuffix: null,
    component: () => import("pages/IndexPage.vue"),
  },
  {
    path: "materiaPrimaAdmin",
    nameSuffix: "materia-prima-admin",
    component: () => import("pages/BobinasMateriaPrimaPage.vue"),
  },
  {
    path: "materiaPrima",
    nameSuffix: "materia-prima",
    component: () => import("pages/MateriaPrimaRegistro.vue"),
  },
  {
    path: "bolsasEmpaques",
    nameSuffix: "bolsas-empaques",
    component: () => import("pages/almacen/BolsasEmpaquesPage.vue"),
  },
  {
    path: "productos",
    nameSuffix: "productos",
    component: () => import("pages/ProductosPage.vue"),
  },
  {
    path: "productoFinal",
    nameSuffix: "producto-final",
    component: () => import("pages/ProductoFinalPage.vue"),
  },
  {
    path: "proveedores",
    nameSuffix: "proveedores",
    component: () => import("pages/ProveedoresPage.vue"),
  },
  {
    path: "proveedores/:id",
    nameSuffix: "proveedor-detalle",
    component: () => import("pages/ProveedorDetailsPage.vue"),
  },
  {
    path: "lineasProduccion",
    nameSuffix: "lineas-produccion",
    component: () => import("pages/LineasProduccionPage.vue"),
  },
  {
    path: "controlSalidas",
    nameSuffix: "control-salidas",
    component: () => import("pages/almacen/ControlSalidasPage.vue"),
  },
  {
    path: "cargarProductos",
    nameSuffix: "cargar-productos",
    component: () => import("pages/almacen/CargarProductosPage.vue"),
  },
  {
    path: "marcas",
    nameSuffix: "marcas",
    component: () => import("pages/BrandsPage.vue"),
  },
  {
    path: "colores",
    nameSuffix: "colores",
    component: () => import("pages/ColorsPage.vue"),
  },
  {
    path: "andenes",
    nameSuffix: "andenes",
    component: () => import("pages/AndenesPage.vue"),
  },
  {
    path: "carritos",
    nameSuffix: "carritos",
    component: () => import("pages/CarritosPage.vue"),
  },
  {
    path: "servicioTransporte",
    nameSuffix: "servicio-transporte",
    component: () => import("pages/ServicioTransportePage.vue"),
  },
  {
    path: "camiones",
    nameSuffix: "camiones",
    component: () => import("pages/CamionesPage.vue"),
  },
  {
    path: "vendedores",
    nameSuffix: "vendedores",
    component: () => import("pages/VendedoresPage.vue"),
  },
  {
    path: "clientes",
    nameSuffix: "clientes",
    component: () => import("pages/ClientesPage.vue"),
  },
  {
    path: "cliente/:id",
    nameSuffix: "cliente-detalle",
    component: () => import("pages/ClientDetailPage.vue"),
  },
  {
    path: "ventas",
    nameSuffix: "ventas",
    component: () => import("pages/PedidosVendedoresPage.vue"),
  },
  {
    path: "pedidos",
    nameSuffix: "pedidos",
    component: () => import("pages/PedidosPage.vue"),
  },
  {
    path: "procesarOrdenes",
    nameSuffix: "procesar-ordenes",
    component: () => import("pages/ProcesarOrdenesPage.vue"),
  },
  {
    path: "pedidosEnviados",
    nameSuffix: "pedidos-enviados",
    component: () => import("pages/almacen/AlmacenPedidosEnviados.vue"),
  },
  {
    path: "inventarioProductos",
    nameSuffix: "inventario-productos",
    component: () => import("pages/ProductsInventoryPage.vue"),
  },
  {
    path: "inventarioHorizon",
    nameSuffix: "inventario-horizon",
    component: () => import("pages/HorizonInventoryPage.vue"),
  },
  {
    path: "historialTraslados",
    nameSuffix: "historial-traslados",
    component: () => import("pages/HistorialTrasladosPage.vue"),
  },
  {
    path: "pedidosCreados",
    nameSuffix: "pedidos-creados",
    component: () => import("pages/PedidosCreadosPage.vue"),
  },
];

const ADMIN_EXTRA = [
  {
    path: "cuentasBancos",
    name: "admin-cuentas-bancos",
    component: () => import("pages/CuentasBancos.vue"),
    meta: authMeta,
  },
  {
    path: "ingresos",
    name: "admin-ingresos",
    component: () => import("pages/IngresosPage.vue"),
    meta: authMeta,
  },
  {
    path: "egresos",
    name: "admin-egresos",
    component: () => import("pages/EgresosPage.vue"),
    meta: authMeta,
  },
  {
    path: "cuentasSupernova",
    name: "admin-cuentas-supernova",
    component: () => import("pages/EnvioDineroPage.vue"),
    meta: authMeta,
  },
  {
    path: "ingresos/historialCajaChica",
    name: "admin-historial-caja-chica",
    component: () => import("pages/HistorialCajaChicaPage.vue"),
    meta: authMeta,
  },
  {
    path: "registroMerma",
    name: "admin-registro-merma",
    component: () => import("pages/RegistroMermaPage.vue"),
    meta: authMeta,
  },
];

/**
 * @param {"Admin" | "Operaciones"} rolePrefix
 * @param {{ extra?: object[] }} [options]
 */
export function createRoleChildren(rolePrefix, options = {}) {
  const shared = SHARED_CHILDREN.map((route) => ({
    path: route.path,
    name:
      route.nameSuffix == null
        ? rolePrefix
        : `${rolePrefix.toLowerCase()}-${route.nameSuffix}`,
    component: route.component,
    meta: authMeta,
  }));

  return [...shared, ...(options.extra || [])];
}

export function createAdminChildren() {
  return createRoleChildren("Admin", { extra: ADMIN_EXTRA });
}

export function createOperacionesChildren() {
  return createRoleChildren("Operaciones");
}
