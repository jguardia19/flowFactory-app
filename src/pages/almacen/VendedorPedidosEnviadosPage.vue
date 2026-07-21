<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { date } from 'quasar'

// Variables reactivas
const loading = ref(false)
const pedidosEnviados = ref([])
const vistaActual = ref('tabla')
const filtros = ref({
  buscar: '',
  vendedor: null,
  fechaDesde: '',
  fechaHasta: ''
})

// Opciones para filtros
const vendedoresOptions = ref([])

// Definición de columnas
const columns = [
  {
    name: 'num_order',
    align: 'left',
    label: 'Número de Orden',
    field: 'num_order',
    sortable: true
  },
  {
    name: 'client',
    align: 'left',
    label: 'Cliente',
    field: 'nameClient',
    sortable: true
  },
  {
    name: 'seller',
    align: 'left',
    label: 'Vendedor',
    field: 'name_seller',
    sortable: true
  },
  {
    name: 'transport',
    align: 'center',
    label: 'Transporte',
    field: 'transport',
    sortable: true
  },
  {
    name: 'products',
    align: 'center',
    label: 'Productos',
    field: 'total_products',
    sortable: true
  },
  {
    name: 'status',
    align: 'center',
    label: 'Estado',
    field: 'order_status',
    sortable: true
  },
  {
    name: 'exit_at',
    align: 'center',
    label: 'Fecha de Salida',
    field: 'exit_at',
    sortable: true
  },
  {
    name: 'actions',
    align: 'center',
    label: 'Acciones',
    field: 'actions'
  }
]

// Computed para filtrar pedidos
const pedidosFiltrados = computed(() => {
  let result = [...pedidosEnviados.value]

  // Filtro por búsqueda
  if (filtros.value.buscar) {
    const buscar = filtros.value.buscar.toLowerCase()
    result = result.filter(pedido =>
      pedido.num_order.toLowerCase().includes(buscar) ||
      pedido.nameClient.toLowerCase().includes(buscar) ||
      pedido.transport.toLowerCase().includes(buscar)
    )
  }

  // Filtro por vendedor
  if (filtros.value.vendedor) {
    result = result.filter(pedido => pedido.seller_id === filtros.value.vendedor)
  }

  // Filtro por fecha desde
  if (filtros.value.fechaDesde) {
    result = result.filter(pedido => {
      const fechaPedido = new Date(pedido.exit_at || pedido.created_at)
      const fechaFiltro = new Date(filtros.value.fechaDesde)
      return fechaPedido >= fechaFiltro
    })
  }

  // Filtro por fecha hasta
  if (filtros.value.fechaHasta) {
    result = result.filter(pedido => {
      const fechaPedido = new Date(pedido.exit_at || pedido.created_at)
      const fechaFiltro = new Date(filtros.value.fechaHasta)
      return fechaPedido <= fechaFiltro
    })
  }

  return result
})

// Funciones para obtener datos
const getPedidosEnviados = async () => {
  loading.value = true
  try {
    const response = await api.get('orders/sending')
    if (response.status === 200 || response.status === 201) {
      pedidosEnviados.value = response.data
      // Extraer vendedores únicos para el filtro
      const vendedoresUnicos = [...new Set(response.data.map(p => ({
        label: `${p.name_seller} ${p.lastname_seller}`,
        value: p.seller_id
      })))]
      vendedoresOptions.value = vendedoresUnicos
    }
  } catch (error) {
    console.error('Error al obtener pedidos enviados:', error)
  } finally {
    loading.value = false
  }
}

const refreshData = () => {
  getPedidosEnviados()
}

const limpiarFiltros = () => {
  filtros.value = {
    buscar: '',
    vendedor: null,
    fechaDesde: '',
    fechaHasta: ''
  }
}

// Funciones de utilidad
const getStatusColor = (idStatus) => {
  switch (idStatus) {
    case 8: return 'green'
    default: return 'grey'
  }
}

const getStatusIcon = (idStatus) => {
  switch (idStatus) {
    case 8: return 'mdi-truck-check'
    default: return 'mdi-help'
  }
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  return date.formatDate(dateString, 'DD/MM/YYYY HH:mm')
}

const formatDateShort = (dateString) => {
  if (!dateString) return 'N/A'
  return date.formatDate(dateString, 'DD/MM/YYYY')
}

// Lifecycle
onMounted(() => {
  getPedidosEnviados()
})
</script>

<template>
  <q-page padding>
    <div class="row q-col-gutter-md">
      <!-- Encabezado con título y acciones -->
      <div class="col-12">
        <div class="row items-center justify-between q-mb-md">
          <div class="col-auto">
            <h5 class="text-h5 q-mt-none q-mb-none text-weight-bold">
              <q-icon name="mdi-truck-delivery" color="primary" size="32px" class="q-mr-sm" />
              Pedidos Enviados
            </h5>
            <p class="text-grey-7 q-mb-none">
              Visualiza todos los pedidos que han sido cargados y enviados
            </p>
          </div>
          <div class="col-auto">
            <q-btn @click="refreshData" :loading="loading" color="primary" icon="mdi-refresh" label="Actualizar" outline
              class="q-mr-sm" />
            <q-chip v-if="pedidosEnviados.length > 0" color="primary" text-color="white" icon="mdi-package-variant">
              {{ pedidosEnviados.length }} pedidos
            </q-chip>
          </div>
        </div>
      </div>

      <!-- Filtros y búsqueda -->
      <div class="col-12">
        <q-card flat bordered class="q-mb-md">
          <q-card-section class="q-py-md">
            <div class="row q-col-gutter-md items-end">
              <div class="col-12 col-md-3">
                <q-input v-model="filtros.buscar" outlined dense placeholder="Buscar por número de orden, cliente..."
                  clearable>
                  <template v-slot:prepend>
                    <q-icon name="mdi-magnify" />
                  </template>
                </q-input>
              </div>
              <div class="col-12 col-md-2">
                <q-btn @click="limpiarFiltros" color="grey-7" icon="mdi-filter-remove" label="Limpiar" outline dense
                  class="full-width" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de pedidos enviados -->
      <div class="col-12">
        <q-card flat bordered>
          <q-table :rows="pedidosFiltrados" :columns="columns" row-key="id" :loading="loading"
            :rows-per-page-options="[10, 20, 50]" :pagination="{ rowsPerPage: 20 }" flat class="pedidos-enviados-table">
            <template v-slot:top>
              <div class="row full-width items-center justify-between q-pa-md">
                <div class="col-auto">
                  <div class="text-h6 text-weight-medium">
                    <q-icon name="mdi-truck-check" color="green" size="24px" class="q-mr-sm" />
                    Lista de Pedidos Enviados
                  </div>
                </div>
                <div class="col-auto">
                  <q-btn-toggle v-model="vistaActual" flat toggle-color="primary" :options="[
                    { label: 'Tabla', value: 'tabla', icon: 'mdi-table' },
                    { label: 'Tarjetas', value: 'tarjetas', icon: 'mdi-view-grid' }
                  ]" size="sm" />
                </div>
              </div>
            </template>

            <!-- Columna de número de orden -->
            <template v-slot:body-cell-num_order="props">
              <q-td :props="props">
                <div class="order-number">
                  <q-btn flat dense @click="verDetalle(props.row)">
                    <q-icon name="mdi-eye" size="16px" class="q-mr-xs text-primary" />
                    <span class="text-weight-medium text-primary">{{ props.row.num_order }}</span>
                  </q-btn>

                </div>
              </q-td>
            </template>

            <!-- Columna de cliente -->
            <template v-slot:body-cell-client="props">
              <q-td :props="props">
                <div class="client-info">
                  <div class="client-name text-weight-medium">{{ props.row.nameClient }}</div>
                  <div class="client-location text-grey-7">
                    <q-icon name="mdi-map-marker" size="14px" class="q-mr-xs" />
                    {{ props.row.city }}, {{ props.row.state }}
                  </div>
                </div>
              </q-td>
            </template>

            <!-- Columna de vendedor -->
            <template v-slot:body-cell-seller="props">
              <q-td :props="props">
                <q-chip color="blue-grey" text-color="white" icon="mdi-account" size="sm">
                  {{ props.row.name_seller }} {{ props.row.lastname_seller }}
                </q-chip>
              </q-td>
            </template>

            <!-- Columna de transporte -->
            <template v-slot:body-cell-transport="props">
              <q-td :props="props">
                <div class="transport-info">
                  <q-chip color="orange" text-color="white" icon="mdi-truck" size="sm">
                    {{ props.row.truck }}
                  </q-chip>
                  <div class="transport-name text-grey-7">{{ props.row.transport }}</div>
                </div>
              </q-td>
            </template>

            <!-- Columna de productos -->
            <template v-slot:body-cell-products="props">
              <q-td :props="props">
                <q-chip color="purple" text-color="white" icon="mdi-package-variant" size="sm">
                  {{ props.row.total_products }}
                </q-chip>
              </q-td>
            </template>

            <!-- Columna de estado -->
            <template v-slot:body-cell-status="props">
              <q-td :props="props">
                <q-chip :color="getStatusColor(props.row.id_status)" text-color="white"
                  :icon="getStatusIcon(props.row.id_status)" size="sm">
                  {{ props.row.order_status }}
                </q-chip>
              </q-td>
            </template>

            <!-- Columna de fecha de salida -->
            <template v-slot:body-cell-exit_at="props">
              <q-td :props="props">
                <div class="date-info">
                  <q-icon name="mdi-calendar-clock" size="16px" color="grey-7" class="q-mr-xs" />
                  {{ formatDate(props.row.exit_at) }}
                </div>
              </q-td>
            </template>

            <!-- Columna de acciones -->
            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <q-btn flat round color="primary" icon="mdi-eye" size="sm" @click="verDetalle(props.row)">
                  <q-tooltip>Ver detalle</q-tooltip>
                </q-btn>
                <q-btn flat round color="green" icon="mdi-download" size="sm" @click="descargarPDF(props.row)">
                  <q-tooltip>Descargar PDF</q-tooltip>
                </q-btn>
              </q-td>
            </template>

            <!-- Estado vacío -->
            <template v-slot:no-data>
              <div class="full-width row flex-center q-pa-lg">
                <div class="text-center">
                  <q-icon name="mdi-truck-off" size="48px" color="grey-5" />
                  <div class="text-h6 text-grey-8 q-mt-sm">
                    No hay pedidos enviados
                  </div>
                  <div class="text-body2 text-grey-7 q-mb-md">
                    No se encontraron pedidos enviados con los filtros seleccionados
                  </div>
                  <q-btn color="primary" icon-right="mdi-refresh" label="Actualizar" @click="refreshData" />
                </div>
              </div>
            </template>
          </q-table>
        </q-card>
      </div>

      <!-- Vista de tarjetas -->
      <div v-if="vistaActual === 'tarjetas'" class="col-12">
        <div class="row q-col-gutter-md">
          <div v-for="pedido in pedidosFiltrados" :key="pedido.id" class="col-12 col-md-6 col-lg-4">
            <q-card class="pedido-card">
              <q-card-section class="q-pb-none">
                <div class="row items-center no-wrap">
                  <div class="col">
                    <div class="text-h6 text-primary">
                      {{ pedido.num_order }}
                    </div>
                    <div class="text-subtitle2 text-grey-7">
                      <q-icon name="mdi-calendar" size="16px" class="q-mr-xs" />
                      {{ formatDateShort(pedido.exit_at) }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <q-chip :color="getStatusColor(pedido.id_status)" text-color="white"
                      :icon="getStatusIcon(pedido.id_status)" size="sm">
                      {{ pedido.order_status }}
                    </q-chip>
                  </div>
                </div>
              </q-card-section>

              <q-separator class="q-my-sm" />

              <q-card-section class="q-py-sm">
                <div class="row q-mb-sm">
                  <div class="col-12">
                    <div class="text-weight-medium">{{ pedido.nameClient }}</div>
                    <div class="text-caption text-grey-7">
                      <q-icon name="mdi-map-marker" size="14px" class="q-mr-xs" />
                      {{ pedido.city }}, {{ pedido.state }}
                    </div>
                  </div>
                </div>

                <div class="row q-mb-sm">
                  <div class="col-6">
                    <div class="text-caption text-grey-7">Vendedor</div>
                    <div class="text-body2">{{ pedido.name_seller }} {{ pedido.lastname_seller }}</div>
                  </div>
                  <div class="col-6">
                    <div class="text-caption text-grey-7">Productos</div>
                    <div class="text-body2">{{ pedido.total_products }}</div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-12">
                    <div class="text-caption text-grey-7">Transporte</div>
                    <div class="text-body2">{{ pedido.transport }} - {{ pedido.truck }}</div>
                  </div>
                </div>
              </q-card-section>

              <q-card-actions align="right">
                <q-btn flat color="primary" icon="mdi-eye" label="Ver" @click="verDetalle(pedido)" />
                <q-btn flat color="green" icon="mdi-download" label="PDF" @click="descargarPDF(pedido)" />
              </q-card-actions>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<style lang="scss" scoped>
.pedidos-enviados-table {
  .order-number {
    display: flex;
    align-items: center;
  }

  .client-info {
    .client-name {
      margin-bottom: 4px;
    }

    .client-location {
      display: flex;
      align-items: center;
      font-size: 12px;
    }
  }

  .transport-info {
    .transport-name {
      margin-top: 4px;
      font-size: 12px;
    }
  }

  .date-info {
    display: flex;
    align-items: center;
    font-size: 13px;
  }
}

.pedido-card {
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
