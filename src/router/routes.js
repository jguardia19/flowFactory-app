const routes = [
  {
    path: "/",
    component: () => import("layouts/LoginLayout.vue"),
    children: [
      {
        path: "",
        name: "login",
        component: () => import("pages/LoginPage.vue"),
      },
    ],
  },
  {
    path: "/Admin",
    component: () => import("layouts/MainLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "",
        name: "Admin",
        component: () => import("pages/IndexPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "materiaPrimaAdmin",
        name: "admin-materia-prima-admin",
        component: () => import("pages/BobinasMateriaPrimaPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "materiaPrima",
        name: "admin-materia-prima",
        component: () => import("pages/MateriaPrimaRegistro.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "bolsasEmpaques",
        name: "admin-bolsas-empaques",
        component: () => import("pages/almacen/BolsasEmpaquesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "productos",
        name: "admin-productos",
        component: () => import("pages/ProductosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "productoFinal",
        name: "admin-producto-final",
        component: () => import("pages/ProductoFinalPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "proveedores",
        name: "admin-proveedores",
        component: () => import("pages/ProveedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "proveedores/:id",
        name: "admin-proveedor-detalle",
        component: () => import("pages/ProveedorDetailsPage.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "lineasProduccion",
        name: "admin-lineas-produccion",
        component: () => import("pages/LineasProduccionPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "controlSalidas",
        name: "admin-control-salidas",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cargarProductos",
        name: "admin-cargar-productos",
        component: () => import("pages/almacen/CargarProductosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "marcas",
        name: "admin-marcas",
        component: () => import("pages/BrandsPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "colores",
        name: "admin-colores",
        component: () => import("pages/ColorsPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "andenes",
        name: "admin-andenes",
        component: () => import("pages/AndenesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "carritos",
        name: "admin-carritos",
        component: () => import("pages/CarritosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "servicioTransporte",
        name: "admin-servicio-transporte",
        component: () => import("pages/ServicioTransportePage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "camiones",
        name: "admin-camiones",
        component: () => import("pages/CamionesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "vendedores",
        name: "admin-vendedores",
        component: () => import("pages/VendedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "clientes",
        name: "admin-clientes",
        component: () => import("pages/ClientesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cliente/:id",
        name: "admin-cliente-detalle",
        component: () => import("pages/ClientDetailPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "ventas",
        name: "admin-ventas",
        component: () => import("pages/PedidosVendedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidos",
        name: "admin-pedidos",
        component: () => import("pages/PedidosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cuentasBancos",
        name: "admin-cuentas-bancos",
        component: () => import("pages/CuentasBancos.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "ingresos",
        name: "admin-ingresos",
        component: () => import("pages/IngresosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "egresos",
        name: "admin-egresos",
        component: () => import("pages/EgresosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cuentasSupernova",
        name: "admin-cuentas-supernova",
        component: () => import("pages/EnvioDineroPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "procesarOrdenes",
        name: "admin-procesar-ordenes",
        component: () => import("pages/ProcesarOrdenesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosEnviados",
        name: "admin-pedidos-enviados",
        component: () => import("pages/almacen/AlmacenPedidosEnviados.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "inventarioProductos",
        name: "admin-inventario-productos",
        component: () => import("pages/ProductsInventoryPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "inventarioHorizon",
        name: "admin-inventario-horizon",
        component: () => import("pages/HorizonInventoryPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "historialTraslados",
        name: "admin-historial-traslados",
        component: () => import("pages/HistorialTrasladosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosCreados",
        name: "admin-pedidos-creados",
        component: () => import("pages/PedidosCreadosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "ingresos/historialCajaChica",
        name: "admin-historial-caja-chica",
        component: () => import("pages/HistorialCajaChicaPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "registroMerma",
        name: "admin-registro-merma",
        component: () => import("pages/RegistroMermaPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/Operaciones",
    component: () => import("layouts/MainLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "",
        name: "Operaciones",
        component: () => import("pages/IndexPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "materiaPrimaAdmin",
        name: "operaciones-materia-prima-admin",
        component: () => import("pages/BobinasMateriaPrimaPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "materiaPrima",
        name: "operaciones-materia-prima",
        component: () => import("pages/MateriaPrimaRegistro.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "bolsasEmpaques",
        name: "operaciones-bolsas-empaques",
        component: () => import("pages/almacen/BolsasEmpaquesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "productos",
        name: "operaciones-productos",
        component: () => import("pages/ProductosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "productoFinal",
        name: "operaciones-producto-final",
        component: () => import("pages/ProductoFinalPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "proveedores",
        name: "operaciones-proveedores",
        component: () => import("pages/ProveedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "proveedores/:id",
        name: "operaciones-proveedor-detalle",
        component: () => import("pages/ProveedorDetailsPage.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "lineasProduccion",
        name: "operaciones-lineas-produccion",
        component: () => import("pages/LineasProduccionPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "controlSalidas",
        name: "operaciones-control-salidas",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cargarProductos",
        name: "operaciones-cargar-productos",
        component: () => import("pages/almacen/CargarProductosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "marcas",
        name: "operaciones-marcas",
        component: () => import("pages/BrandsPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "colores",
        name: "operaciones-colores",
        component: () => import("pages/ColorsPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "andenes",
        name: "operaciones-andenes",
        component: () => import("pages/AndenesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "carritos",
        name: "operaciones-carritos",
        component: () => import("pages/CarritosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "servicioTransporte",
        name: "operaciones-servicio-transporte",
        component: () => import("pages/ServicioTransportePage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "camiones",
        name: "operaciones-camiones",
        component: () => import("pages/CamionesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "vendedores",
        name: "operaciones-vendedores",
        component: () => import("pages/VendedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "clientes",
        name: "operaciones-clientes",
        component: () => import("pages/ClientesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cliente/:id",
        name: "operaciones-cliente-detalle",
        component: () => import("pages/ClientDetailPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "ventas",
        name: "operaciones-ventas",
        component: () => import("pages/PedidosVendedoresPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidos",
        name: "operaciones-pedidos",
        component: () => import("pages/PedidosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "procesarOrdenes",
        name: "operaciones-procesar-ordenes",
        component: () => import("pages/ProcesarOrdenesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosEnviados",
        name: "operaciones-pedidos-enviados",
        component: () => import("pages/almacen/AlmacenPedidosEnviados.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "inventarioProductos",
        name: "operaciones-inventario-productos",
        component: () => import("pages/ProductsInventoryPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "inventarioHorizon",
        name: "operaciones-inventario-horizon",
        component: () => import("pages/HorizonInventoryPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "historialTraslados",
        name: "operaciones-historial-traslados",
        component: () => import("pages/HistorialTrasladosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosCreados",
        name: "operaciones-pedidos-creados",
        component: () => import("pages/PedidosCreadosPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/Vendedora",
    name: "Vendedora",
    component: () => import("layouts/MainLayout.vue"),
    redirect: "/Vendedora/ventas",
    meta: {
      auth: true,
    },
    children: [
      {
        path: "clientes",
        name: "vendedora-clientes",
        component: () => import("pages/ClientesVendedorPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cliente/:id",
        name: "vendedora-cliente-detalle",
        component: () => import("pages/ClientDetailPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidos",
        name: "vendedora-pedidos",
        component: () => import("pages/PedidosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "ventas",
        name: "vendedora-ventas",
        component: () => import("pages/VendedorVentasPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosEnviados",
        name: "vendedora-pedidos-enviados",
        component: () =>
          import("pages/almacen/VendedorPedidosEnviadosPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/Almacen",
    name: "Almacen",
    component: () => import("layouts/MainLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "controlSalidas",
        name: "almacen-control-salidas",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "bolsasEmpaques",
        name: "almacen-bolsas-empaques",
        component: () => import("pages/almacen/BolsasEmpaquesPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "cargarProductos",
        name: "almacen-cargar-productos",
        component: () => import("pages/almacen/CargarProductosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidos",
        name: "almacen-pedidos",
        component: () => import("pages/almacen/OrdenesPedidosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "carritos",
        name: "almacen-carritos",
        component: () => import("pages/CarritosPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "inventarioProductos",
        name: "almacen-inventario-productos",
        component: () => import("pages/ProductsInventoryPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "pedidosEnviados",
        name: "almacen-pedidos-enviados",
        component: () => import("pages/almacen/AlmacenPedidosEnviados.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/Produccion",
    component: () => import("layouts/ProduccionLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "",
        name: "Produccion",
        component: () => import("pages/ProductoFinalPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/AlmacenDespacho",
    component: () => import("layouts/MainLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "controlSalidas",
        name: "despacho",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "registroMerma",
        name: "almacen-registro-merma",
        component: () => import("pages/RegistroMermaPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/configuraciones",
    component: () => import("layouts/MainLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "usuarios",
        name: "usuarios",
        component: () => import("pages/configuration/UsersPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "tipoUsuarios",
        name: "tipoUsuarios",
        component: () => import("pages/configuration/TypeUsersPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: "modulos",
        name: "modulos",
        component: () => import("pages/configuration/ModulosPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },
  {
    path: "/Despacho",
    component: () => import("layouts/DespachoLayout.vue"),
    meta: {
      auth: true,
    },
    children: [
      {
        path: "",
        name: "Despacho",
        component: () => import("pages/despacho/DespachoPage.vue"),
        meta: {
          auth: true,
        },
      },
      {
        path: ":id",
        name: "despacho-detalle",
        component: () => import("pages/despacho/DespachoDetailsPage.vue"),
        meta: {
          auth: true,
        },
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    name: "error-404",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
