<template>
  <q-page padding class="dashboard-page">
    <!-- Header -->
    <div class="row items-start q-mb-md q-col-gutter-md">
      <div class="col-12 col-md-8">
        <div class="text-h5 text-weight-bold q-mb-xs">
          <q-icon name="mdi-view-dashboard" color="secondary" size="32px" class="q-mr-sm" />
          Dashboard operativo
        </div>
        <div class="text-subtitle1 text-grey-7">
          Hola{{ login.nameUser ? `, ${login.nameUser}` : "" }} — resumen de módulos
          <span class="text-caption text-grey-6"> (datos de demostración)</span>
        </div>
      </div>
      <div class="col-12 col-md-4 flex justify-end items-center q-gutter-sm">
        <q-chip outline color="secondary" icon="mdi-calendar-today">
          {{ fechaHoy }}
        </q-chip>
        <q-btn flat round color="secondary" icon="mdi-refresh" :loading="refreshing" @click="refreshMock">
          <q-tooltip>Actualizar (mock)</q-tooltip>
        </q-btn>
      </div>
    </div>

    <!-- KPIs -->
    <div class="row q-col-gutter-md q-mb-md">
      <div v-for="kpi in kpis" :key="kpi.id" class="col-12 col-sm-6 col-md-4 col-lg-2">
        <q-card class="kpi-card" flat bordered>
          <q-card-section class="q-pa-md">
            <div class="row items-center no-wrap">
              <q-avatar :color="kpi.color" text-color="white" size="42px" class="q-mr-sm">
                <q-icon :name="kpi.icon" size="22px" />
              </q-avatar>
              <div class="col">
                <div class="text-caption text-grey-7 text-uppercase">{{ kpi.label }}</div>
                <div class="text-h6 text-weight-bold">{{ kpi.value }}</div>
              </div>
            </div>
            <div class="text-caption q-mt-sm" :class="kpi.trend >= 0 ? 'text-positive' : 'text-negative'">
              <q-icon :name="kpi.trend >= 0 ? 'mdi-trending-up' : 'mdi-trending-down'" size="14px" />
              {{ Math.abs(kpi.trend) }}% vs ayer
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <!-- Pedidos recientes -->
      <div class="col-12 col-lg-7">
        <q-card flat bordered class="panel-card">
          <q-card-section class="row items-center justify-between">
            <div class="text-subtitle1 text-weight-medium">
              <q-icon name="mdi-clipboard-list" color="secondary" class="q-mr-xs" />
              Pedidos recientes
            </div>
            <q-btn flat dense color="secondary" label="Ver todos" :to="rutaPedidos" />
          </q-card-section>
          <q-separator />
          <q-card-section class="q-pa-none">
            <q-list separator>
              <q-item v-for="pedido in pedidosRecientes" :key="pedido.id">
                <q-item-section avatar>
                  <q-avatar color="grey-3" text-color="secondary" size="36px">
                    {{ pedido.id }}
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ pedido.cliente }}</q-item-label>
                  <q-item-label caption>
                    {{ pedido.vendedor }} · {{ pedido.fecha }}
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-chip dense :color="statusColor(pedido.estado)" text-color="white" size="sm">
                    {{ pedido.estado }}
                  </q-chip>
                  <div class="text-weight-medium q-mt-xs">{{ formatMoney(pedido.total) }}</div>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <!-- Actividad / alertas -->
      <div class="col-12 col-lg-5">
        <q-card flat bordered class="panel-card q-mb-md">
          <q-card-section class="text-subtitle1 text-weight-medium">
            <q-icon name="mdi-bell-ring" color="secondary" class="q-mr-xs" />
            Alertas operativas
          </q-card-section>
          <q-separator />
          <q-card-section class="q-pa-none">
            <q-list>
              <q-item v-for="alerta in alertas" :key="alerta.id">
                <q-item-section avatar>
                  <q-icon :name="alerta.icon" :color="alerta.color" size="24px" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ alerta.titulo }}</q-item-label>
                  <q-item-label caption>{{ alerta.detalle }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <span class="text-caption text-grey-6">{{ alerta.hora }}</span>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>

        <q-card flat bordered class="panel-card">
          <q-card-section class="text-subtitle1 text-weight-medium">
            <q-icon name="mdi-warehouse" color="secondary" class="q-mr-xs" />
            Estado de andenes
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div v-for="anden in andenes" :key="anden.id" class="row items-center q-mb-sm">
              <div class="col-4 text-body2">{{ anden.nombre }}</div>
              <div class="col-5">
                <q-linear-progress :value="anden.ocupacion" :color="anden.ocupacion > 0.8 ? 'negative' : 'secondary'"
                  rounded size="8px" />
              </div>
              <div class="col-3 text-right text-caption">
                {{ Math.round(anden.ocupacion * 100) }}%
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Producción / inventario -->
      <div class="col-12 col-md-6">
        <q-card flat bordered class="panel-card">
          <q-card-section class="text-subtitle1 text-weight-medium">
            <q-icon name="mdi-factory" color="secondary" class="q-mr-xs" />
            Líneas de producción
          </q-card-section>
          <q-separator />
          <q-card-section class="q-pa-none">
            <q-markup-table flat dense>
              <thead>
                <tr>
                  <th class="text-left">Línea</th>
                  <th class="text-left">Producto</th>
                  <th class="text-center">Estado</th>
                  <th class="text-right">Avance</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="linea in lineasProduccion" :key="linea.id">
                  <td>{{ linea.nombre }}</td>
                  <td>{{ linea.producto }}</td>
                  <td class="text-center">
                    <q-badge :color="linea.activa ? 'positive' : 'grey'">
                      {{ linea.activa ? "Activa" : "Parada" }}
                    </q-badge>
                  </td>
                  <td class="text-right">{{ linea.avance }}%</td>
                </tr>
              </tbody>
            </q-markup-table>
          </q-card-section>
        </q-card>
      </div>

      <!-- Finanzas resumen -->
      <div class="col-12 col-md-6">
        <q-card flat bordered class="panel-card">
          <q-card-section class="row items-center justify-between">
            <div class="text-subtitle1 text-weight-medium">
              <q-icon name="mdi-cash-multiple" color="secondary" class="q-mr-xs" />
              Finanzas del día
            </div>
            <q-btn flat dense color="secondary" label="Ingresos" :to="rutaIngresos" />
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div class="row q-col-gutter-md">
              <div class="col-6">
                <div class="finance-box finance-box--in">
                  <div class="text-caption">Ingresos</div>
                  <div class="text-h6 text-weight-bold text-positive">
                    {{ formatMoney(finanzas.ingresos) }}
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="finance-box finance-box--out">
                  <div class="text-caption">Egresos</div>
                  <div class="text-h6 text-weight-bold text-negative">
                    {{ formatMoney(finanzas.egresos) }}
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div class="finance-box">
                  <div class="text-caption">Balance neto</div>
                  <div class="text-h5 text-weight-bold text-secondary">
                    {{ formatMoney(finanzas.ingresos - finanzas.egresos) }}
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Accesos rápidos -->
      <div class="col-12">
        <q-card flat bordered class="panel-card">
          <q-card-section class="text-subtitle1 text-weight-medium">
            <q-icon name="mdi-lightning-bolt" color="secondary" class="q-mr-xs" />
            Accesos rápidos
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div v-for="link in accesosRapidos" :key="link.to" class="col-6 col-sm-4 col-md-3 col-lg-2">
                <q-btn class="full-width access-btn" outline color="secondary" :icon="link.icon" :label="link.label"
                  :to="link.to" no-caps align="left" padding="12px 14px" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from "vue";
import { useLoginStore } from "src/core/auth/login-store";

defineOptions({
  name: "HomePage",
});

const login = useLoginStore();
const refreshing = ref(false);

const rolPrefix = computed(() => {
  const rol = login.rol || "Admin";
  return `/${rol}`;
});

const rutaPedidos = computed(() => `${rolPrefix.value}/pedidos`);
const rutaIngresos = computed(() => "/Admin/ingresos");

const fechaHoy = computed(() =>
  new Date().toLocaleDateString("es-MX", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
);

/** Datos mock — sustituir por API cuando existan endpoints de dashboard */
const kpis = ref([
  {
    id: "pedidos",
    label: "Pedidos hoy",
    value: "28",
    trend: 12,
    icon: "mdi-clipboard-check",
    color: "secondary",
  },
  {
    id: "despacho",
    label: "En despacho",
    value: "9",
    trend: -4,
    icon: "mdi-truck-delivery",
    color: "primary",
  },
  {
    id: "almacen",
    label: "Salidas almacén",
    value: "41",
    trend: 8,
    icon: "mdi-human-dolly",
    color: "teal",
  },
  {
    id: "prod",
    label: "Kg producidos",
    value: "12.4k",
    trend: 5,
    icon: "mdi-factory",
    color: "deep-orange",
  },
  {
    id: "stock",
    label: "SKUs bajos",
    value: "7",
    trend: 15,
    icon: "mdi-alert-box",
    color: "negative",
  },
  {
    id: "caja",
    label: "Caja chica",
    value: "$8,450",
    trend: 2,
    icon: "mdi-cash-register",
    color: "positive",
  },
]);

const pedidosRecientes = ref([
  {
    id: "1842",
    cliente: "Distribuidora Norte SA",
    vendedor: "Ana López",
    fecha: "Hoy 09:15",
    estado: "Procesando",
    total: 45200,
  },
  {
    id: "1841",
    cliente: "Empaques del Sur",
    vendedor: "Carlos Ruiz",
    fecha: "Hoy 08:40",
    estado: "Despacho",
    total: 28900,
  },
  {
    id: "1840",
    cliente: "Comercial Horizonte",
    vendedor: "Ana López",
    fecha: "Ayer 16:20",
    estado: "Enviado",
    total: 67150,
  },
  {
    id: "1839",
    cliente: "Plásticos MX",
    vendedor: "María Soto",
    fecha: "Ayer 14:05",
    estado: "Pendiente",
    total: 12400,
  },
  {
    id: "1838",
    cliente: "Grupo Andina",
    vendedor: "Carlos Ruiz",
    fecha: "Ayer 11:30",
    estado: "Cancelado",
    total: 9800,
  },
]);

const alertas = ref([
  {
    id: 1,
    icon: "mdi-package-variant-closed-remove",
    color: "warning",
    titulo: "Stock bajo — Bolsa 25kg",
    detalle: "Quedan 48 unidades en almacén",
    hora: "10:02",
  },
  {
    id: 2,
    icon: "mdi-truck",
    color: "secondary",
    titulo: "Camión #3 asignado",
    detalle: "Pedido 1841 listo para carga en Andén 2",
    hora: "09:48",
  },
  {
    id: 3,
    icon: "mdi-cog-off",
    color: "negative",
    titulo: "Línea B en pausa",
    detalle: "Paro por ajuste de calibre — 25 min",
    hora: "09:20",
  },
  {
    id: 4,
    icon: "mdi-cash-plus",
    color: "positive",
    titulo: "Ingreso registrado",
    detalle: "Depósito cliente Norte — $45,200",
    hora: "08:55",
  },
]);

const andenes = ref([
  { id: 1, nombre: "Andén 1", ocupacion: 0.85 },
  { id: 2, nombre: "Andén 2", ocupacion: 0.6 },
  { id: 3, nombre: "Andén 3", ocupacion: 0.2 },
  { id: 4, nombre: "Andén 4", ocupacion: 0.95 },
]);

const lineasProduccion = ref([
  { id: 1, nombre: "Línea A", producto: "Film stretch 20µm", activa: true, avance: 72 },
  { id: 2, nombre: "Línea B", producto: "Bolsa industrial", activa: false, avance: 40 },
  { id: 3, nombre: "Línea C", producto: "Lámina HDPE", activa: true, avance: 88 },
  { id: 4, nombre: "Línea D", producto: "Empaque termo", activa: true, avance: 55 },
]);

const finanzas = ref({
  ingresos: 128450,
  egresos: 42300,
});

const accesosRapidos = computed(() => {
  const base = rolPrefix.value;
  return [
    { label: "Pedidos", icon: "mdi-clipboard-list", to: `${base}/pedidos` },
    { label: "Control salidas", icon: "mdi-human-dolly", to: `${base}/controlSalidas` },
    { label: "Productos", icon: "mdi-tag", to: `${base}/productos` },
    { label: "Inventario", icon: "mdi-package-variant", to: `${base}/inventarioProductos` },
    { label: "Andenes", icon: "mdi-warehouse", to: `${base}/andenes` },
    { label: "Procesar", icon: "mdi-cog-play", to: `${base}/procesarOrdenes` },
  ];
});

function formatMoney(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

function statusColor(estado) {
  const map = {
    Pendiente: "orange",
    Procesando: "secondary",
    Despacho: "primary",
    Enviado: "positive",
    Cancelado: "negative",
  };
  return map[estado] || "grey";
}

async function refreshMock() {
  refreshing.value = true;
  await new Promise((r) => setTimeout(r, 600));
  // Simula variación ligera; reemplazar por fetch al API de dashboard
  kpis.value = kpis.value.map((k) => ({
    ...k,
    trend: Math.round((Math.random() * 20 - 5) * 10) / 10,
  }));
  refreshing.value = false;
}
</script>

<style lang="scss" scoped>
.dashboard-page {
  max-width: 1600px;
  margin: 0 auto;
}

.kpi-card,
.panel-card {
  border-radius: 12px;
  background: #fff;
}

.kpi-card {
  height: 100%;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 4px 14px rgba(9, 103, 171, 0.12);
  }
}

.finance-box {
  border-radius: 10px;
  padding: 14px 16px;
  background: #f5f7fa;

  &--in {
    background: rgba(33, 186, 69, 0.08);
  }

  &--out {
    background: rgba(193, 0, 21, 0.06);
  }
}

.access-btn {
  min-height: 48px;
}

.body--dark {

  .kpi-card,
  .panel-card {
    background: #1b263b;
  }

  .finance-box {
    background: rgba(255, 255, 255, 0.05);
  }
}
</style>
