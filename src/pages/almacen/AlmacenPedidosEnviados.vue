<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from 'src/boot/axios';
import { date } from 'quasar';
import { moneyFormated } from "src/filterMoney";

// Variables reactivas
const loading = ref(false);
const pedidosEnviados = ref([]);
const vistaActual = ref('tabla');
//const API_URL = 'http://192.168.10.101/api/';

// Modal variables
const showModal = ref(false);
const detalleLoading = ref(false);
const detalleOrden = ref([]);
const ordenSeleccionada = ref(null);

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
    name: 'almacen',
    align: 'center',
    label: 'Almacen',
    field: 'warehouse',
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
    name: 'created_at',
    align: 'center',
    label: 'Fecha Creación',
    field: 'created_at',
    sortable: true
  },
  {
    name: 'actions',
    align: 'center',
    label: 'Acciones',
    field: 'actions'
  }
]

// Función para obtener pedidos con status 3
const getPedidosEnviados = async () => {
  loading.value = true
  try {
    const response = await api.get('convertidora/orders/sending')
    if (response.status === 200 || response.status === 201) {
      pedidosEnviados.value = response.data
    }
  } catch (error) {
    console.error('Error al obtener pedidos:', error)
  } finally {
    loading.value = false
  }
}

const refreshData = () => {
  getPedidosEnviados()
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  return date.formatDate(dateString, 'DD/MM/YYYY HH:mm')
}

const getStatusColor = (idStatus) => {
  switch (idStatus) {
    case 3: return 'orange'
    default: return 'grey'
  }
}

const verDetalle = async (pedido) => {
  console.log('Ver detalle:', pedido)
  ordenSeleccionada.value = pedido;
  detalleLoading.value = true;
  showModal.value = true;

  try {
    const response = await api.get(`convertidora/orders/detail/${pedido.id}`)
    if (response.status === 200 || response.status === 201) {
      detalleOrden.value = response.data;
    }
  } catch (error) {
    console.error('Error al obtener detalle del pedido:', error)
  } finally {
    detalleLoading.value = false;
  }
}

const cerrarModal = () => {
  showModal.value = false;
  detalleOrden.value = [];
  ordenSeleccionada.value = null;
}

const calcularTotal = computed(() => {
  return detalleOrden.value.reduce((total, item) => total + (item.quantity * item.price), 0);
});

// Lifecycle
const API_URL = ref(process.env.API_URL || "");
onMounted(() => {
  getPedidosEnviados()
})
</script>

<template>
  <q-page padding>
    <div class="row q-col-gutter-md">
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
      <div class="col-12">
        <q-card flat bordered>
          <q-table :rows="pedidosEnviados" :columns="columns" row-key="id" :loading="loading"
            :rows-per-page-options="[10, 20, 50]" :pagination="{ rowsPerPage: 20 }" flat class="pedidos-enviados-table">
            <template v-slot:top>
              <div class="row full-width items-center justify-between q-pa-md">
                <div class="col-auto">
                  <div class="text-h6 text-weight-medium">
                    <q-icon name="mdi-truck-check" color="green" size="24px" class="q-mr-sm" />
                    Lista de Pedidos Enviados
                  </div>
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

            <!-- Columna de vendedor -->
            <template v-slot:body-cell-almacen="props">
              <q-td :props="props">
                <q-chip color="blue" text-color="white" v-if="props.row.is_horizon === 0 || !props.row.is_horizon">
                  Convertidora </q-chip>
                <q-chip color="positive" text-color="white" v-else> Horizon </q-chip>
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
                <q-chip :color="getStatusColor(props.row.id_status)" text-color="white" icon="mdi-truck" size="sm">
                  {{ props.row.order_status }}
                </q-chip>
              </q-td>
            </template>

            <!-- Columna de fecha de creación -->
            <template v-slot:body-cell-created_at="props">
              <q-td :props="props">
                <div class="date-info">
                  <q-icon name="mdi-calendar" size="16px" color="grey-7" class="q-mr-xs" />
                  {{ formatDate(props.row.created_at) }}
                </div>
              </q-td>
            </template>

            <!-- Columna de acciones -->
            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <a :href="`${API_URL}convertidora/reports/orderReportFinal/${props.row.id}`" target="_blank">
                  <q-btn flat round color="primary" icon="mdi-printer" size="sm">
                    <q-tooltip>Imprimir Orden</q-tooltip>
                  </q-btn>
                </a>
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
                    No se encontraron pedidos con status 3
                  </div>
                  <q-btn color="primary" icon-right="mdi-refresh" label="Actualizar" @click="refreshData" />
                </div>
              </div>
            </template>
          </q-table>
        </q-card>
      </div>
    </div>
  </q-page>

  <!-- Modal de detalle -->
  <q-dialog v-model="showModal" persistent max-width="1200px">
    <q-card style="min-width: 1200px">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6">
          <q-icon name="mdi-file-document-outline" class="q-mr-sm" />
          Detalle de Orden #{{ ordenSeleccionada?.num_order }}
        </div>
        <q-space />
        <q-btn icon="close" flat round dense @click="cerrarModal" />
      </q-card-section>

      <q-card-section>
        <div class="row q-col-gutter-md q-mb-md" v-if="ordenSeleccionada">
          <div class="col-6">
            <q-card flat bordered>
              <q-card-section>
                <div class="text-subtitle2 text-grey-7">Cliente</div>
                <div class="text-h6">{{ ordenSeleccionada.nameClient }}</div>
                <div class="text-body2 text-grey-7">
                  <q-icon name="mdi-map-marker" size="14px" class="q-mr-xs" />
                  {{ ordenSeleccionada.city }}, {{ ordenSeleccionada.state }}
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-6">
            <q-card flat bordered>
              <q-card-section>
                <div class="text-subtitle2 text-grey-7">Vendedor</div>
                <div class="text-h6">{{ ordenSeleccionada.name_seller }} {{ ordenSeleccionada.lastname_seller }}</div>
                <div class="text-body2 text-grey-7">
                  <q-chip :color="getStatusColor(ordenSeleccionada.id_status)" text-color="white" size="sm">
                    {{ ordenSeleccionada.order_status }}
                  </q-chip>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>

        <q-table :rows="detalleOrden" :columns="[
          { name: 'code', label: 'Código', field: 'code', align: 'left' },
          { name: 'product', label: 'Producto', field: 'product_name', align: 'left' },
          { name: 'packaging', label: 'Empaque', field: 'packaging_name', align: 'center' },
          { name: 'quantity', label: 'Cantidad', field: 'quantity', align: 'center' },
          { name: 'price', label: 'Precio', field: 'price', align: 'right' },
          { name: 'subtotal', label: 'Subtotal', field: 'subtotal', align: 'right' },
          { name: 'status', label: 'Inventario', field: 'inventory_status', align: 'center' }
        ]" row-key="id" :loading="detalleLoading" flat bordered>
          <template v-slot:body-cell-product="props">
            <q-td :props="props">
              <div>
                <div class="text-weight-medium">{{ props.row.product_name }}</div>
                <div class="text-caption text-grey-7">{{ props.row.code }}</div>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-packaging="props">
            <q-td :props="props">
              <q-chip color="blue-grey" text-color="white" size="sm">
                {{ props.row.packaging_name }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-quantity="props">
            <q-td :props="props">
              <q-chip color="purple" text-color="white" size="sm">
                {{ props.row.quantity }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-price="props">
            <q-td :props="props">
              {{ moneyFormated(props.row.price) }}
            </q-td>
          </template>

          <template v-slot:body-cell-subtotal="props">
            <q-td :props="props">
              <div class="text-weight-bold">
                {{ moneyFormated(props.row.quantity * props.row.price) }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-chip :color="props.row.exists_in_inventory ? 'green' : 'red'" text-color="white" size="sm"
                :icon="props.row.exists_in_inventory ? 'mdi-check' : 'mdi-alert'">
                {{ props.row.exists_in_inventory ? 'Disponible' : 'No disponible' }}
              </q-chip>
            </q-td>
          </template>
        </q-table>
      </q-card-section>

      <q-card-section class="row items-center justify-between">
        <div class="text-h6">
          Total: {{ moneyFormated(calcularTotal) }}
        </div>
        <div>
          <q-btn flat label="Cerrar" @click="cerrarModal" />
          <!-- <a :href="`${API_URL}convertidora/reports/orderReport/${ordenSeleccionada?.id}`" target="_blank">
            <q-btn color="primary" icon="mdi-printer" label="Imprimir" class="q-ml-sm" />
          </a> -->
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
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

  .date-info {
    display: flex;
    align-items: center;
    font-size: 13px;
  }
}
</style>
