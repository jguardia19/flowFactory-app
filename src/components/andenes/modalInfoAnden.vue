<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 1200px; max-width: 95vw">
      <q-card-section class="bg-primary text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon name="mdi-information" class="q-mr-sm" />
            Información del {{ andenData?.name || 'Anden' }}
          </div>
          <q-btn flat round dense icon="mdi-close" @click="emit('close')" />
        </div>
      </q-card-section>

      <q-separator />

      <!-- Filtro por fecha -->
      <q-card-section class="bg-grey-1 q-pa-md">
        <div class="row q-gutter-md items-end">
          <div class="col-12 col-md-4">
            <q-input v-model="selectedDate" type="date" outlined dense label="Filtrar por fecha" bg-color="white">
              <template v-slot:prepend>
                <q-icon name="mdi-calendar" color="primary" />
              </template>
              <template v-slot:append>
                <q-icon v-if="selectedDate" name="close" @click="clearDateFilter" class="cursor-pointer" />
              </template>
            </q-input>
          </div>

          <div class="col-12 col-md-4">
            <div class="row q-gutter-sm">
              <q-btn color="primary" icon="mdi-filter" label="Filtrar" @click="applyDateFilter" :loading="loading"
                dense />
              <q-btn color="grey-6" icon="mdi-filter-off" label="Limpiar" @click="clearDateFilter" flat dense />
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="stats-info">
              <q-chip color="secondary" text-color="white" icon="mdi-package-variant">
                Total: {{ ordenes.length }} órdenes
              </q-chip>
            </div>
          </div>
        </div>

        <div class="row q-mt-sm" v-if="selectedDate">
          <div class="col-12">
            <q-chip removable @remove="clearDateFilter" color="primary" text-color="white" icon="mdi-calendar">
              Fecha: {{ formatDateShort(selectedDate) }}
            </q-chip>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll">
        <div v-if="loading" class="text-center q-pa-lg">
          <q-spinner-dots size="50px" color="primary" />
          <div class="text-subtitle1 q-mt-md">Cargando órdenes...</div>
        </div>

        <div v-else-if="ordenes.length === 0" class="text-center q-pa-lg">
          <q-icon name="mdi-package-variant-remove" size="64px" color="grey-5" />
          <div class="text-subtitle1 text-grey-7 q-mt-md">
            No hay órdenes registradas para este anden
          </div>
        </div>

        <div v-else>
          <q-table :rows="ordenes" :columns="columns" row-key="id" flat bordered :pagination="{ rowsPerPage: 10 }">
            <template v-slot:body-cell-order="props">
              <q-td :props="props">
                <div class="order-info">
                  <q-chip color="secondary" text-color="white" icon="mdi-receipt" size="sm">
                    {{ props.row.num_order }}
                  </q-chip>
                  <div class="order-details">
                    <div class="total-products">{{ props.row.total_products }} productos</div>
                    <div class="total-amount">${{ formatCurrency(props.row.total_pagar) }}</div>
                  </div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-client="props">
              <q-td :props="props">
                <div class="client-info">
                  <div class="client-name">{{ props.row.nameClient }}</div>
                  <div class="client-location">{{ props.row.city }}, {{ props.row.state }}</div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-seller="props">
              <q-td :props="props">
                <q-chip color="orange" text-color="white" icon="mdi-account-tie" size="sm">
                  {{ props.row.name_seller }} {{ props.row.lastname_seller }}
                </q-chip>
              </q-td>
            </template>

            <template v-slot:body-cell-transport="props">
              <q-td :props="props">
                <div class="transport-info">
                  <q-chip color="blue" text-color="white" icon="mdi-truck" size="sm">
                    {{ props.row.truck }}
                  </q-chip>
                  <div class="transport-name">{{ props.row.transport }}</div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-status="props">
              <q-td :props="props">
                <q-chip :color="getStatusColor(props.row.id_status)" text-color="white"
                  :icon="getStatusIcon(props.row.id_status)" size="sm">
                  {{ props.row.order_status }}
                </q-chip>
              </q-td>
            </template>

            <template v-slot:body-cell-dates="props">
              <q-td :props="props">
                <div class="dates-info">
                  <div class="created-date">
                    <q-icon name="mdi-calendar-plus" size="14px" class="q-mr-xs" />
                    <strong>Creada:</strong> {{ formatDate(props.row.created_at) }}
                  </div>
                  <div v-if="props.row.asigned_at" class="assigned-date">
                    <q-icon name="mdi-calendar-check" size="14px" class="q-mr-xs" />
                    <strong>Asignada:</strong> {{ formatDate(props.row.asigned_at) }}
                  </div>
                  <div v-if="props.row.exit_at" class="exit-date">
                    <q-icon name="mdi-calendar-arrow-right" size="14px" class="q-mr-xs" />
                    <strong>Salida:</strong> {{ formatDate(props.row.exit_at) }}
                  </div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-priority="props">
              <q-td :props="props">
                <q-badge :color="props.row.priority === 1 ? 'red' : 'green'"
                  :label="props.row.priority === 1 ? 'Alta' : 'Normal'" />
              </q-td>
            </template>
          </q-table>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, watch } from "vue";
import { api } from "src/boot/axios";

const props = defineProps({
  modal: Boolean,
  andenData: Object,
});

const { modal, andenData } = toRefs(props);
const emit = defineEmits(["close"]);

const loading = ref(false);
const ordenes = ref([]);
const selectedDate = ref('');

const columns = [
  {
    name: 'order',
    label: 'Orden',
    align: 'left',
    field: 'num_order',
    sortable: true
  },
  {
    name: 'client',
    label: 'Cliente',
    align: 'left',
    field: 'nameClient',
    sortable: true
  },
  {
    name: 'seller',
    label: 'Vendedor',
    align: 'center',
    field: 'name_seller',
    sortable: true
  },
  {
    name: 'transport',
    label: 'Transporte',
    align: 'center',
    field: 'transport',
    sortable: true
  },
  {
    name: 'status',
    label: 'Estado',
    align: 'center',
    field: 'order_status',
    sortable: true
  },
  {
    name: 'priority',
    label: 'Prioridad',
    align: 'center',
    field: 'priority',
    sortable: true
  },
  {
    name: 'dates',
    label: 'Fechas',
    align: 'center',
    field: 'created_at',
    sortable: true
  }
];

const getOrdenesAnden = async (andenId, date = null) => {
  if (!andenId) return;

  loading.value = true;
  try {
    let url = `convertidora/orders/loadingDock/${andenId}`;

    if (date) {
      url += `?date=${date}`;
    }

    const response = await api.get(url);
    if (response.status === 200) {
      ordenes.value = response.data;
    }
  } catch (error) {
    console.error('Error al cargar órdenes del anden:', error);
    ordenes.value = [];
  } finally {
    loading.value = false;
  }
};

const applyDateFilter = () => {
  if (!andenData.value) return;
  getOrdenesAnden(andenData.value.id, selectedDate.value);
};

const clearDateFilter = () => {
  selectedDate.value = '';
  if (andenData.value) {
    getOrdenesAnden(andenData.value.id);
  }
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatDateShort = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

const getStatusColor = (statusId) => {
  const colors = {
    1: 'orange',
    2: 'blue',
    3: 'purple',
    4: 'green',
    5: 'red'
  };
  return colors[statusId] || 'grey';
};

const getStatusIcon = (statusId) => {
  const icons = {
    1: 'mdi-clock',
    2: 'mdi-truck-delivery',
    3: 'mdi-package-variant',
    4: 'mdi-check-circle',
    5: 'mdi-close-circle'
  };
  return icons[statusId] || 'mdi-help-circle';
};

watch(modal, (newVal) => {
  if (newVal && andenData.value) {
    selectedDate.value = '';
    getOrdenesAnden(andenData.value.id);
  }
});
</script>

<style lang="scss" scoped>
.order-info {
  .order-details {
    margin-top: 4px;
    font-size: 12px;

    .total-products {
      color: #666;
    }

    .total-amount {
      font-weight: 600;
      color: #1976d2;
    }
  }
}

.client-info {
  .client-name {
    font-weight: 600;
    margin-bottom: 2px;
  }

  .client-location {
    font-size: 12px;
    color: #666;
  }
}

.transport-info {
  .transport-name {
    font-size: 12px;
    color: #666;
    margin-top: 4px;
  }
}

.dates-info {
  font-size: 11px;

  .created-date,
  .assigned-date,
  .exit-date {
    margin-bottom: 2px;

    strong {
      font-weight: 600;
    }
  }

  .created-date {
    color: #666;
  }

  .assigned-date {
    color: #1976d2;
  }

  .exit-date {
    color: #4caf50;
  }
}

.stats-info {
  display: flex;
  justify-content: flex-end;
}
</style>
