import {
  createAdminChildren,
  createOperacionesChildren,
} from "./roleRouteFactory";

const authMeta = { auth: true };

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
    meta: authMeta,
    children: createAdminChildren(),
  },
  {
    path: "/Operaciones",
    component: () => import("layouts/MainLayout.vue"),
    meta: authMeta,
    children: createOperacionesChildren(),
  },
  {
    path: "/Vendedora",
    name: "Vendedora",
    component: () => import("layouts/MainLayout.vue"),
    redirect: "/Vendedora/ventas",
    meta: authMeta,
    children: [
      {
        path: "clientes",
        name: "vendedora-clientes",
        component: () => import("pages/ClientesVendedorPage.vue"),
        meta: authMeta,
      },
      {
        path: "cliente/:id",
        name: "vendedora-cliente-detalle",
        component: () => import("pages/ClientDetailPage.vue"),
        meta: authMeta,
      },
      {
        path: "pedidos",
        name: "vendedora-pedidos",
        component: () => import("pages/PedidosPage.vue"),
        meta: authMeta,
      },
      {
        path: "ventas",
        name: "vendedora-ventas",
        component: () => import("pages/VendedorVentasPage.vue"),
        meta: authMeta,
      },
      {
        path: "pedidosEnviados",
        name: "vendedora-pedidos-enviados",
        component: () =>
          import("pages/almacen/VendedorPedidosEnviadosPage.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/Almacen",
    name: "Almacen",
    component: () => import("layouts/MainLayout.vue"),
    meta: authMeta,
    children: [
      {
        path: "controlSalidas",
        name: "almacen-control-salidas",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: authMeta,
      },
      {
        path: "bolsasEmpaques",
        name: "almacen-bolsas-empaques",
        component: () => import("pages/almacen/BolsasEmpaquesPage.vue"),
        meta: authMeta,
      },
      {
        path: "cargarProductos",
        name: "almacen-cargar-productos",
        component: () => import("pages/almacen/CargarProductosPage.vue"),
        meta: authMeta,
      },
      {
        path: "pedidos",
        name: "almacen-pedidos",
        component: () => import("pages/almacen/OrdenesPedidosPage.vue"),
        meta: authMeta,
      },
      {
        path: "carritos",
        name: "almacen-carritos",
        component: () => import("pages/CarritosPage.vue"),
        meta: authMeta,
      },
      {
        path: "inventarioProductos",
        name: "almacen-inventario-productos",
        component: () => import("pages/ProductsInventoryPage.vue"),
        meta: authMeta,
      },
      {
        path: "pedidosEnviados",
        name: "almacen-pedidos-enviados",
        component: () => import("pages/almacen/AlmacenPedidosEnviados.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/Produccion",
    component: () => import("layouts/ProduccionLayout.vue"),
    meta: authMeta,
    children: [
      {
        path: "",
        name: "Produccion",
        component: () => import("pages/ProductoFinalPage.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/AlmacenDespacho",
    component: () => import("layouts/MainLayout.vue"),
    meta: authMeta,
    children: [
      {
        path: "controlSalidas",
        name: "despacho",
        component: () => import("pages/almacen/ControlSalidasPage.vue"),
        meta: authMeta,
      },
      {
        path: "registroMerma",
        name: "almacen-registro-merma",
        component: () => import("pages/RegistroMermaPage.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/configuraciones",
    component: () => import("layouts/MainLayout.vue"),
    meta: authMeta,
    children: [
      {
        path: "usuarios",
        name: "usuarios",
        component: () => import("pages/configuration/UsersPage.vue"),
        meta: authMeta,
      },
      {
        path: "tipoUsuarios",
        name: "tipoUsuarios",
        component: () => import("pages/configuration/TypeUsersPage.vue"),
        meta: authMeta,
      },
      {
        path: "modulos",
        name: "modulos",
        component: () => import("pages/configuration/ModulosPage.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/Despacho",
    component: () => import("layouts/DespachoLayout.vue"),
    meta: authMeta,
    children: [
      {
        path: "",
        name: "Despacho",
        component: () => import("pages/despacho/DespachoPage.vue"),
        meta: authMeta,
      },
      {
        path: ":id",
        name: "despacho-detalle",
        component: () => import("pages/despacho/DespachoDetailsPage.vue"),
        meta: authMeta,
      },
    ],
  },
  {
    path: "/:catchAll(.*)*",
    name: "error-404",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
