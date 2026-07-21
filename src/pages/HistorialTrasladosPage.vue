<template>
  <q-page padding class="bg-grey-2">
    <div class="row q-col-gutter-md">
      <!-- Header -->
      <div class="col-12">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="row items-center">
              <div class="col-12 col-md-6">
                <div class="text-h5">
                  <q-btn flat round dense icon="mdi-arrow-left" color="white" @click="$router.back()" class="q-mr-sm">
                    <q-tooltip class="bg-white text-primary">
                      Regresar
                    </q-tooltip>
                  </q-btn>
                  <q-icon name="mdi-truck-delivery" size="32px" class="q-mr-sm" />
                  Historial de Traslados
                </div>
                <div class="text-subtitle2 q-mt-xs">
                  Registro de movimientos al inventario Horizon
                </div>
              </div>
              <div class="col-12 col-md-6 text-right">
                <q-btn color="white" text-color="primary" icon="mdi-refresh" label="Actualizar" @click="getHistory"
                  :loading="loading" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Filtros -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="row q-col-gutter-md items-center">
              <div class="col-12 col-md-3">
                <q-input outlined v-model="search" placeholder="Buscar por código o producto..." dense>
                  <template v-slot:prepend>
                    <q-icon name="mdi-magnify" />
                  </template>
                  <template v-slot:append v-if="search">
                    <q-icon name="mdi-close" class="cursor-pointer" @click="search = ''" />
                  </template>
                </q-input>
              </div>

              <div class="col-12 col-md-3">
                <q-select outlined v-model="filterAction" :options="actionOptions" label="Tipo de movimiento" dense
                  emit-value map-options>
                  <template v-slot:prepend>
                    <q-icon name="mdi-filter" />
                  </template>
                </q-select>
              </div>

              <div class="col-12 col-md-3">
                <q-input outlined v-model="filterDate" type="date" label="Fecha" dense>
                  <template v-slot:prepend>
                    <q-icon name="mdi-calendar" />
                  </template>
                </q-input>
              </div>

              <div class="col-12 col-md-3">
                <q-btn flat color="grey-7" icon="mdi-filter-remove" label="Limpiar filtros" @click="clearFilters" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de historial -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <q-table :rows="filteredHistory" :columns="columns" row-key="id" flat bordered :pagination="pagination"
              :loading="loading" :rows-per-page-options="[10, 25, 50, 100]">
              <!-- Columna de marca -->
              <template v-slot:body-cell-marca="props">
                <q-td :props="props">
                  <div class="row items-center">
                    <q-icon name="mdi-tag" size="18px" color="secondary" class="q-mr-xs" />
                    <span class="text-weight-medium">{{ props.row.marca }}</span>
                  </div>
                </q-td>
              </template>

              <!-- Columna de producto -->
              <template v-slot:body-cell-producto="props">
                <q-td :props="props">
                  <div>
                    <div class="text-weight-bold">{{ props.row.code }}</div>
                    <div class="text-caption text-grey-7">{{ props.row.producto }}</div>
                  </div>
                </q-td>
              </template>

              <!-- Columna de cantidad -->
              <template v-slot:body-cell-quantity="props">
                <q-td :props="props">
                  <q-chip :color="props.row.action === 'add' ? 'positive' : 'warning'" text-color="white" dense>
                    <q-icon :name="props.row.action === 'add' ? 'mdi-plus' : 'mdi-minus'" size="16px" class="q-mr-xs" />
                    {{ props.row.quantity }} unidades
                  </q-chip>
                </q-td>
              </template>

              <!-- Columna de acción -->
              <template v-slot:body-cell-action="props">
                <q-td :props="props">
                  <q-badge :color="props.row.action === 'add' ? 'positive' : 'orange'"
                    :label="props.row.action === 'add' ? 'Entrada' : 'Salida'" class="q-px-md q-py-xs">
                    <q-icon :name="props.row.action === 'add' ? 'mdi-arrow-down-bold' : 'mdi-arrow-up-bold'" size="14px"
                      class="q-ml-xs" />
                  </q-badge>
                </q-td>
              </template>

              <!-- Columna de fecha -->
              <template v-slot:body-cell-created_at="props">
                <q-td :props="props">
                  <div class="row items-center">
                    <q-icon name="mdi-calendar-clock" size="16px" color="grey-7" class="q-mr-xs" />
                    <span>{{ formatDateTime(props.row.created_at) }}</span>
                  </div>
                </q-td>
              </template>

              <!-- Columna de acciones -->
              <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="text-center">
                  <q-btn v-if="props.row.action === 'add'" round flat color="primary" icon="mdi-file-pdf-box"
                    @click="downloadReport(props.row.id)" size="sm">
                    <q-tooltip>Descargar reporte PDF</q-tooltip>
                  </q-btn>
                  <span v-else class="text-grey-5">-</span>
                </q-td>
              </template>

              <!-- Sin datos -->
              <template v-slot:no-data>
                <div class="full-width row flex-center q-pa-lg">
                  <div class="text-center">
                    <q-icon name="mdi-truck-delivery-outline" size="64px" color="grey-5" />
                    <p class="text-h6 text-grey-7 q-mt-md">No hay traslados registrados</p>
                    <p class="text-grey-6">Los movimientos aparecerán aquí</p>
                  </div>
                </div>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>

      <!-- Resumen estadístico -->
      <div class="col-12">
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-4">
            <q-card class="stat-card bg-positive text-white">
              <q-card-section>
                <div class="row items-center">
                  <div class="col">
                    <div class="text-h6">Total Entradas</div>
                    <div class="text-h4 text-weight-bold">{{ totalEntradas }}</div>
                  </div>
                  <div class="col-auto">
                    <q-icon name="mdi-arrow-down-bold-circle" size="48px" />
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card class="stat-card bg-orange text-white">
              <q-card-section>
                <div class="row items-center">
                  <div class="col">
                    <div class="text-h6">Total Salidas</div>
                    <div class="text-h4 text-weight-bold">{{ totalSalidas }}</div>
                  </div>
                  <div class="col-auto">
                    <q-icon name="mdi-arrow-up-bold-circle" size="48px" />
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <div class="col-12 col-md-4">
            <q-card class="stat-card bg-info text-white">
              <q-card-section>
                <div class="row items-center">
                  <div class="col">
                    <div class="text-h6">Total Movimientos</div>
                    <div class="text-h4 text-weight-bold">{{ history.length }}</div>
                  </div>
                  <div class="col-auto">
                    <q-icon name="mdi-swap-horizontal-bold" size="48px" />
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { api } from "src/boot/axios";
import { date } from "quasar";

// Stores
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

const API_URL = ref("");

onMounted(() => {
  API_URL.value = process.env.API_URL;
  getHistory();
});

// Variables reactivas
const loading = ref(false);
const history = ref([]);
const search = ref("");
const filterAction = ref("all");
const filterDate = ref("");

// Opciones de filtro
const actionOptions = [
  { label: "Todos", value: "all" },
  { label: "Entradas", value: "add" },
  { label: "Salidas", value: "return" },
];

// Paginación
const pagination = ref({
  rowsPerPage: 25,
  sortBy: "created_at",
  descending: true,
});

// Columnas de la tabla
const columns = [
  {
    name: "marca",
    align: "left",
    label: "Marca",
    field: "marca",
    sortable: true,
  },
  {
    name: "producto",
    align: "left",
    label: "Producto",
    field: "producto",
    sortable: true,
  },
  {
    name: "quantity",
    align: "center",
    label: "Cantidad",
    field: "quantity",
    sortable: true,
  },
  {
    name: "action",
    align: "center",
    label: "Tipo",
    field: "action",
    sortable: true,
  },
  {
    name: "created_at",
    align: "center",
    label: "Fecha",
    field: "created_at",
    sortable: true,
  },
  {
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
  },
];

// Obtener historial
const getHistory = async () => {
  try {
    loading.value = true;
    const response = await api.get("convertidora/inventory_horizon/history");

    if (response.status === 200 || response.status === 201) {
      history.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar el historial de traslados"
    );
  } finally {
    loading.value = false;
  }
};

// Descargar reporte PDF
const downloadReport = (id) => {
  const reportUrl = `${API_URL.value}convertidora/reports/inventoryHistory/${id}`;

  fetch(reportUrl)
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Traslado-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Error al descargar el PDF:", error);
      notification.setActiveNotification(
        "error",
        "mdi-alert",
        "Error al descargar el reporte"
      );
    });
};

// Limpiar filtros
const clearFilters = () => {
  search.value = "";
  filterAction.value = "all";
  filterDate.value = "";
};

// Computed - Historial filtrado
const filteredHistory = computed(() => {
  let filtered = [...history.value];

  // Filtro por búsqueda
  if (search.value) {
    const searchLower = search.value.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.code.toLowerCase().includes(searchLower) ||
        item.producto.toLowerCase().includes(searchLower) ||
        item.marca.toLowerCase().includes(searchLower)
    );
  }

  // Filtro por tipo de acción
  if (filterAction.value !== "all") {
    filtered = filtered.filter((item) => item.action === filterAction.value);
  }

  // Filtro por fecha
  if (filterDate.value) {
    filtered = filtered.filter((item) => {
      const itemDate = date.formatDate(item.created_at, "YYYY-MM-DD");
      return itemDate === filterDate.value;
    });
  }

  return filtered;
});

// Computed - Total de entradas
const totalEntradas = computed(() => {
  return filteredHistory.value
    .filter((item) => item.action === "add")
    .reduce((sum, item) => sum + parseInt(item.quantity || 0), 0);
});

// Computed - Total de salidas
const totalSalidas = computed(() => {
  return filteredHistory.value
    .filter((item) => item.action === "return")
    .reduce((sum, item) => sum + parseInt(item.quantity || 0), 0);
});

// Formatear fecha y hora
const formatDateTime = (dateString) => {
  if (!dateString) return "";
  return date.formatDate(dateString, "DD/MM/YYYY HH:mm");
};
</script>

<style lang="scss" scoped>
.stat-card {
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
}
</style>
