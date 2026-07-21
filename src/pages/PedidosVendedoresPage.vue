<template>
  <q-page padding>
    <modal-detail-pedido :modal="modal_detail" :pedido="pedido" :details="detalle_pedido" @close="closeModal"
      @updatedPrice="updatedPriceOrder" @updatedQuantity="updatedQuantityOrder"></modal-detail-pedido>

    <!-- Header con estadísticas -->
    <div class="row q-mb-md">
      <div class="col-12 col-md-6">
        <h5 class="text-h5 q-mt-none q-mb-sm text-weight-bold">
          <q-icon name="mdi-clipboard-list-outline" color="primary" size="32px" class="q-mr-sm" />
          Gestión de Pedidos
        </h5>
        <p class="text-subtitle1 q-mt-none text-grey-8">
          Administra y visualiza todos los pedidos de los vendedores
        </p>
      </div>
      <div class="col-12 col-md-6 flex justify-end items-center">
        <q-btn color="secondary" icon-right="mdi-refresh" label="Actualizar" class="q-px-md" @click="refreshPedidos" />
      </div>
    </div>

    <!-- Tarjeta principal -->
    <q-card class="pedidos-card">
      <q-card-section class="q-pa-none">
        <!-- Barra de búsqueda y filtros -->
        <div class="row q-pa-md bg-grey-2">
          <div class="col-12 col-md-3 q-px-sm">
            <q-input label="Buscar pedido" outlined dense v-model="buscar" bg-color="white" class="search-input">
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
              <template v-slot:append>
                <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-input type="date" label="Filtrar por fecha" outlined dense v-model="fecha" bg-color="white"
              class="date-input" @change="applyFilters">
              <template v-slot:prepend>
                <q-icon name="mdi-calendar" color="primary" />
              </template>
              <template v-slot:append>
                <q-icon v-if="fecha" name="close" @click="resetDate" class="cursor-pointer" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-select outlined dense v-model="selectedVendedor" :options="vendedores" label="Filtrar por vendedor"
              option-value="id" option-label="label" bg-color="white" class="vendor-select" clearable
              @update:model-value="getPedidosBySeller(selectedVendedor.userId)">
              <template v-slot:prepend>
                <q-icon name="mdi-face-agent" color="secondary" />
              </template>
              <template v-slot:no-option>
                <q-item>
                  <q-item-section class="text-grey">
                    No hay vendedores disponibles
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-select outlined dense v-model="selectedStatus" :options="statusOptions" label="Filtrar por estatus"
              bg-color="white" class="status-select" clearable @update:model-value="applyFilters">
              <template v-slot:prepend>
                <q-icon name="mdi-filter-variant" color="deep-orange" />
              </template>
              <template v-slot:option="scope">
                <q-item v-bind="scope.itemProps">
                  <q-item-section avatar>
                    <q-icon :name="scope.opt.icon" :color="scope.opt.color" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>{{ scope.opt.label }}</q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
        </div>

        <!-- Chips de filtros activos -->
        <div class="row q-px-md q-py-sm bg-grey-1" v-if="hasActiveFilters">
          <div class="col-12 flex items-center">
            <div class="text-subtitle2 text-grey-8 q-mr-sm">
              Filtros activos:
            </div>
            <q-chip v-if="fecha" dense removable color="primary" text-color="white" icon="mdi-calendar"
              @remove="resetDate">
              Fecha: {{ formatDate(fecha) }}
            </q-chip>
            <q-chip v-if="selectedVendedor" dense removable color="secondary" text-color="white" icon="mdi-face-agent"
              @remove="
                selectedVendedor = null;
              applyFilters();
              ">
              Vendedor: {{ selectedVendedor.label }}
            </q-chip>
            <q-chip v-if="selectedStatus" dense removable :color="selectedStatus.color" text-color="white"
              :icon="selectedStatus.icon" @remove="
                selectedStatus = null;
              applyFilters();
              ">
              Estatus: {{ selectedStatus.label }}
            </q-chip>
            <q-btn v-if="hasActiveFilters" flat dense color="grey-8" label="Limpiar todos" icon="mdi-close-circle"
              @click="clearAllFilters" class="q-ml-sm" />
          </div>
        </div>

        <!-- Estadísticas de pedidos -->
        <div class="row q-pa-md bg-white">
          <div class="col-12 col-md-3 q-px-sm">
            <q-card flat bordered class="stats-card">
              <q-card-section class="q-pa-sm">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-clipboard-list" size="36px" color="primary" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">
                      {{ filteredPedidos.length }}
                    </div>
                    <div class="text-caption text-grey-8">Pedidos totales</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card flat bordered class="stats-card">
              <q-card-section class="q-pa-sm">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-cash-check" size="36px" color="positive" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">
                      {{ completedOrdersCount }}
                    </div>
                    <div class="text-caption text-grey-8">
                      Pedidos completados
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card flat bordered class="stats-card">
              <q-card-section class="q-pa-sm">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-truck-fast" size="36px" color="purple-9" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">
                      {{ inProgressOrdersCount }}
                    </div>
                    <div class="text-caption text-grey-8">
                      Pedidos en proceso
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card flat bordered class="stats-card">
              <q-card-section class="q-pa-sm">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-clipboard-text-clock" size="36px" color="amber-9" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">
                      {{ pendingOrdersCount }}
                    </div>
                    <div class="text-caption text-grey-8">
                      Pedidos pendientes
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>

        <!-- Tabla de pedidos -->
        <q-table :rows="filteredPedidos" :columns="columns" row-key="id" :filter="buscar"
          :rows-per-page-options="[20, 40]" :pagination-label="paginationLabel" flat bordered class="pedidos-table">
          <template v-slot:top>
            <div class="row full-width q-px-md q-py-sm">
              <div class="col-6">
                <div class="text-subtitle1 text-weight-medium">
                  Lista de Pedidos
                </div>
              </div>
              <div class="col-6 text-right">
                <q-btn-toggle v-model="viewMode" flat toggle-color="primary" :options="[
                  { label: 'Tabla', value: 'table', icon: 'mdi-table' },
                  {
                    label: 'Tarjetas',
                    value: 'cards',
                    icon: 'mdi-view-grid',
                  },
                ]" size="sm" />
              </div>
            </div>
          </template>

          <template v-slot:body-cell-num_order="props">
            <q-td :props="props" class="order-cell">
              <div class="text-weight-medium text-primary">
                {{ props.row.num_order }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-nameClient="props">
            <q-td :props="props" class="client-cell">
              <div class="flex items-center">
                <q-avatar color="secondary" text-color="white" size="28px" class="q-mr-sm">
                  {{
                    props.row.nameClient
                      ? props.row.nameClient[0].toUpperCase()
                      : "C"
                  }}
                </q-avatar>
                <div class="text-weight-medium">{{ props.row.nameClient }}</div>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-transport="props">
            <q-td :props="props">
              <q-chip outline color="blue-7" text-color="blue-7" icon="mdi-truck-delivery" size="sm"
                class="transport-chip">
                {{ props.row.transport }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-dir="props">
            <q-td :props="props">
              <div class="location-info">
                <div class="location-city">
                  <q-icon name="mdi-map-marker" size="16px" color="deep-orange" />
                  {{ props.row.state }} - {{ props.row.city }}
                </div>
                <div class="location-address text-grey-8 text-caption">
                  {{ props.row.address }}
                </div>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-cant="props">
            <q-td :props="props">
              <q-chip color="purple" text-color="white" icon="mdi-tag" size="sm" class="quantity-chip">
                {{ props.row.total_products }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-chip outline :color="getStatusColor(props.row.id_status)"
                :text-color="getStatusColor(props.row.id_status)" :icon="getStatusIcon(props.row.id_status)" size="sm"
                class="status-chip">
                {{ props.row.order_status }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-vend="props">
            <q-td :props="props">
              <div class="seller-info">
                <q-icon name="mdi-face-agent" color="secondary" size="18px" class="q-mr-xs" />
                <span class="text-weight-medium">
                  {{ props.row.name_seller }} {{ props.row.lastname_seller }}
                </span>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-created_at="props">
            <q-td :props="props">
              <div class="date-info">
                <q-icon name="mdi-calendar-clock" size="16px" color="grey-7" class="q-mr-xs" />
                {{ formatDate(props.row.created_at) }}
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div class="flex justify-center">
                <q-btn flat round color="secondary" icon="mdi-eye" @click="getDetailPedido(props.row)">
                  <q-tooltip class="bg-secondary text-white shadow-4" :offset="[10, 10]">
                    Ver Pedido
                  </q-tooltip>
                </q-btn>
              </div>
            </q-td>
          </template>

          <!-- Estado vacío -->
          <template v-slot:no-data>
            <div class="full-width row flex-center q-pa-lg">
              <div class="text-center">
                <q-icon name="mdi-clipboard-text-off" size="48px" color="grey-5" />
                <div class="text-h6 text-grey-8 q-mt-sm">
                  No hay pedidos disponibles
                </div>
                <div class="text-body2 text-grey-7 q-mb-md">
                  No se encontraron pedidos con los filtros seleccionados
                </div>
                <q-btn color="primary" icon-right="mdi-refresh" label="Actualizar" @click="refreshPedidos" />
              </div>
            </div>
          </template>
        </q-table>

        <!-- Vista de tarjetas (alternativa) -->
        <div v-if="viewMode === 'cards'" class="row q-col-gutter-md q-pa-md">
          <div v-for="order in filteredPedidos" :key="order.id" class="col-12 col-md-6 col-lg-4">
            <q-card class="order-card">
              <q-card-section class="q-pb-none">
                <div class="row items-center no-wrap">
                  <div class="col">
                    <div class="text-h6 text-primary">
                      {{ order.num_order }}
                    </div>
                    <div class="text-subtitle2">
                      <q-icon name="mdi-calendar" size="16px" class="q-mr-xs" />
                      {{ formatDate(order.created_at) }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <q-chip outline :color="getStatusColor(order.id_status)"
                      :text-color="getStatusColor(order.id_status)" :icon="getStatusIcon(order.id_status)" size="sm">
                      {{ order.order_status }}
                    </q-chip>
                  </div>
                </div>
              </q-card-section>

              <q-separator class="q-my-sm" />

              <q-card-section class="q-py-sm">
                <div class="row items-center q-mb-sm">
                  <div class="col-12">
                    <div class="flex items-center">
                      <q-avatar color="secondary" text-color="white" size="28px" class="q-mr-sm">
                        {{
                          order.nameClient
                            ? order.nameClient[0].toUpperCase()
                            : "C"
                        }}
                      </q-avatar>
                      <div class="text-weight-medium">
                        {{ order.nameClient }}
                      </div>
                    </div>
                  </div>
                </div>

                <div class="row q-mb-sm">
                  <div class="col-12">
                    <div class="location-info">
                      <div class="location-city">
                        <q-icon name="mdi-map-marker" size="16px" color="deep-orange" />
                        {{ order.state }} - {{ order.city }}
                      </div>
                      <div class="location-address text-grey-8 text-caption">
                        {{ order.address }}
                      </div>
                    </div>
                  </div>
                </div>

                <div class="row q-mb-sm">
                  <div class="col-6">
                    <div class="text-caption text-grey-8">Transporte</div>
                    <div class="flex items-center">
                      <q-icon name="mdi-truck-delivery" size="16px" color="blue-7" class="q-mr-xs" />
                      {{ order.transport }}
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="text-caption text-grey-8">Productos</div>
                    <div class="flex items-center">
                      <q-icon name="mdi-tag-multiple" size="16px" color="purple" class="q-mr-xs" />
                      {{ order.total_products }}
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-12">
                    <div class="text-caption text-grey-8">Vendedor</div>
                    <div class="flex items-center">
                      <q-icon name="mdi-face-agent" size="16px" color="secondary" class="q-mr-xs" />
                      {{ order.name_seller }} {{ order.lastname_seller }}
                    </div>
                  </div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions align="right">
                <q-btn flat color="secondary" icon="mdi-eye" label="Ver detalles" @click="getDetailPedido(order)" />
              </q-card-actions>
            </q-card>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { computed, onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";
import { date } from "quasar";

//import components
import modalDetailPedido from "src/components/Pedidos/modalDetailPedido.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

import { useAdminOrdersStore } from "src/stores/admin-orders-store";
const adminOrders = useAdminOrdersStore();

const { ordenes } = storeToRefs(adminOrders);

const buscar = ref("");
const columns = [
  {
    name: "num_order",
    align: "center",
    label: "Orden",
    field: "num_order",
    sortable: true,
  },
  {
    name: "nameClient",
    align: "left",
    label: "Cliente",
    field: "nameClient",
    sortable: true,
  },
  {
    name: "transport",
    align: "center",
    label: "Transporte",
    field: "transport",
    sortable: true,
  },
  {
    name: "dir",
    align: "left",
    label: "Dirección",
    field: "dir",
    sortable: true,
  },
  {
    name: "cant",
    align: "center",
    label: "Cantidad",
    field: "cant",
    sortable: true,
  },
  {
    name: "status",
    align: "center",
    label: "Estatus",
    field: "status",
    sortable: true,
  },
  {
    name: "vend",
    align: "left",
    label: "Vendedor/a",
    field: "vend",
    sortable: true,
  },
  {
    name: "created_at",
    align: "center",
    label: "Creado",
    field: "created_at",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

// Función para personalizar la etiqueta de paginación
const paginationLabel = (firstRowIndex, endRowIndex, totalRowsNumber) => {
  return `${firstRowIndex} a ${endRowIndex} de ${totalRowsNumber} pedidos`;
};

// Función para formatear fechas
const formatDate = (dateString) => {
  if (!dateString) return "";
  const formattedDate = date.formatDate(dateString, "DD/MM/YYYY");
  return formattedDate;
};

// Función para obtener el color según el estado
const getStatusColor = (statusId) => {
  switch (statusId) {
    case 1:
      return "light-blue-9";
    case 2:
      return "amber-9";
    case 3:
      return "purple-9";
    case 4:
      return "red-8";
    case 5:
      return "light-green-9";
    case 6:
      return "grey-7";
    default:
      return "grey";
  }
};

// Función para obtener el icono según el estado
const getStatusIcon = (statusId) => {
  switch (statusId) {
    case 1:
      return "mdi-clipboard-list";
    case 2:
      return "mdi-warehouse";
    case 3:
      return "mdi-truck-fast-outline";
    case 4:
      return "mdi-package-variant-closed-check";
    case 5:
      return "mdi-cash-check";
    case 6:
      return "mdi-pause-circle";
    default:
      return "mdi-help-circle";
  }
};

// Variables para filtros
const fecha = ref("");
const selectedVendedor = ref(null);
const selectedStatus = ref(null);
const viewMode = ref("table");

// Opciones para el filtro de estatus
const statusOptions = [
  {
    label: "Pendiente",
    value: 1,
    color: "light-blue-9",
    icon: "mdi-clipboard-list",
  },
  { label: "En almacén", value: 2, color: "amber-9", icon: "mdi-warehouse" },
  {
    label: "En tránsito",
    value: 3,
    color: "purple-9",
    icon: "mdi-truck-fast-outline",
  },
  {
    label: "Entregado",
    value: 4,
    color: "red-8",
    icon: "mdi-package-variant-closed-check",
  },
  { label: "Pagado", value: 5, color: "light-green-9", icon: "mdi-cash-check" },
  { label: "Pausado", value: 6, color: "grey-7", icon: "mdi-pause-circle" },
];

// Verificar si hay filtros activos
const hasActiveFilters = computed(() => {
  return fecha.value || selectedVendedor.value || selectedStatus.value;
});

// Función para resetear la fecha
const resetDate = () => {
  fecha.value = "";
  applyFilters();
};

// Función para limpiar todos los filtros
const clearAllFilters = () => {
  fecha.value = "";
  selectedVendedor.value = null;
  selectedStatus.value = null;
  getAllPedidos();
};

// Función para actualizar los pedidos
const refreshPedidos = () => {
  getAllPedidos();
};

// Datos y referencias
let allPedidos = ref([]);
let pedidos = ref([]);
let vendedores = ref([]);

// Opciones de vendedores para el select
const vendedoresOptions = computed(() => {
  const uniqueVendedores = [];
  const vendedoresMap = new Map();

  allPedidos.value.forEach((pedido) => {
    if (pedido.id_seller && !vendedoresMap.has(pedido.id_seller)) {
      vendedoresMap.set(pedido.id_seller, true);
      uniqueVendedores.push({
        label: `${pedido.name_seller} ${pedido.lastname_seller}`,
        value: pedido.id_seller,
      });
    }
  });

  return uniqueVendedores;
});

// Filtrar pedidos según los criterios seleccionados
const filteredPedidos = computed(() => {
  let result = [...pedidos.value];

  // Filtrar por vendedor
  if (selectedVendedor.value) {
    result = result.filter(
      (pedido) => pedido.id_seller === selectedVendedor.value.value
    );
  }

  // Filtrar por estatus
  if (selectedStatus.value) {
    result = result.filter(
      (pedido) => pedido.id_status === selectedStatus.value.value
    );
  }

  return result;
});

// Contadores para estadísticas
const completedOrdersCount = computed(() => {
  return filteredPedidos.value.filter((pedido) => pedido.id_status === 5)
    .length;
});

const inProgressOrdersCount = computed(() => {
  return filteredPedidos.value.filter((pedido) =>
    [2, 3, 4].includes(pedido.id_status)
  ).length;
});

const pendingOrdersCount = computed(() => {
  return filteredPedidos.value.filter((pedido) => pedido.id_status === 1)
    .length;
});

// Aplicar filtros
const applyFilters = () => {
  if (fecha.value) {
    getAllPedidos(fecha.value);
  } else {
    getAllPedidos();
  }
};

onMounted(() => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  fecha.value = formattedDate;
  //getAllPedidos(formattedDate);
  getAllVendedores();
});

// Obtener todos los pedidos
const getAllPedidos = async (date = null) => {
  try {
    let endpoint = date
      ? `convertidora/orders/date/${date}`
      : `convertidora/orders`;

    const response = await api.get(endpoint);
    if (response.status == 200 || response.status == 201) {
      allPedidos.value = response.data;
      pedidos.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los pedidos"
    );
  }
};

//obtener todos los vendedores
const getAllVendedores = async () => {
  try {
    const response = await api.get(`usersType/4`);
    if (response.status == 201 || response.status == 200) {
      vendedores.value = response.data.map((item) => {
        item.label = `${item.name_user} ${item.lastname_user}`;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

//get pedidos por vendedor
const getPedidosBySeller = async (id) => {
  try {
    const response = await api.get(`convertidora/orders/seller/${id}`);
    if (response.status == 200 || response.status == 201) {
      pedidos.value = response.data;
      allPedidos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_detail = ref(false);
let pedido = reactive({});
let detalle_pedido = ref([]);
const getDetailPedido = async (item) => {
  try {
    pedido = Object.assign({}, item);
    let id = item.id;
    const response = await api.get(`convertidora/orders/detail/${id}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
      modal_detail.value = true;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los detalles del pedido"
    );
  }
};

//actualizar precio
const updatedPriceOrder = async (item) => {
  try {
    let data = {
      price: parseFloat(item.price),
      order_id: item.order_id,
    };
    const response = await api.put(
      `convertidora/orders/updatedPrice/${item.id}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getDetailPedido(pedido);
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const updatedQuantityOrder = async (item) => {
  try {
    let data = {
      quantity: parseInt(item.quantity),
      order_id: item.order_id,
    };
    const response = await api.put(
      `convertidora/orders/updatedQuantity/${item.id}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getDetailPedido(pedido);
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const closeModal = () => {
  pedido = {};
  modal_detail.value = false;
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos para la página de pedidos
.pedidos-card {
  border-radius: $card-border-radius;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: box-shadow $transition-speed;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }

  .search-input,
  .date-input {
    .q-field__control {
      border-radius: 8px;
    }
  }

  .pedidos-table {
    .q-table__top {
      padding: 16px;
    }

    thead tr th {
      font-weight: 600;
      background-color: $secondary;
      padding: 12px 8px;
    }

    tbody tr {
      transition: background-color $transition-speed;

      &:hover {
        background-color: rgba(0, 0, 0, 0.03);
      }
    }

    .order-cell {
      font-size: 15px;
    }

    .client-cell {
      padding: 8px;
    }

    .location-info {
      .location-city {
        display: flex;
        align-items: center;
        font-weight: 500;
        margin-bottom: 2px;
      }

      .location-address {
        padding-left: 20px;
        line-height: 1.2;
      }
    }

    .seller-info {
      display: flex;
      align-items: center;
    }

    .date-info {
      display: flex;
      align-items: center;
      font-size: 13px;
    }

    .transport-chip,
    .quantity-chip,
    .status-chip {
      font-size: 12px;
      height: 24px;
    }
  }
}

// Estilos para modo oscuro
body.body--dark {
  .pedidos-card {
    background-color: #1e1e1e;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);

    &:hover {
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }

    .pedidos-table {
      thead tr th {
        background-color: #2d2d2d;
      }

      tbody tr {
        &:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }
      }
    }
  }
}
</style>
