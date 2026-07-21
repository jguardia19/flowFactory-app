<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 1100px; max-width: 90vw">
      <q-card-section class="bg-primary text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon name="mdi-history" class="q-mr-sm" />
            Historial de {{ lineData?.name || 'Línea de Producción' }}
          </div>
          <q-btn flat round dense icon="mdi-close" @click="emit('close')" />
        </div>
      </q-card-section>

      <q-card-section class="bg-grey-1 q-pa-md">
        <div class="row">

          <div class="col-8 col-md-8 col-lg-8 flex items-center">

            <q-input v-model="selectedDate" type="date" outlined dense label="Filtrar por fecha" bg-color="white"
              style="width: 350px;">
              <template v-slot:prepend>
                <q-icon name="mdi-calendar" color="primary" />
              </template>
              <template v-slot:append>
                <q-icon v-if="selectedDate" name="close" @click="clearDateFilter" class="cursor-pointer" />
              </template>
            </q-input>

            <q-btn class="q-ml-sm" color="primary" icon="mdi-filter" label="Filtrar" @click="applyDateFilter"
              :loading="loading" dense />
            <q-btn class="q-ml-sm" color="grey-6" icon="mdi-filter-off" label="Limpiar" @click="clearDateFilter" flat
              dense />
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
          <div class="text-subtitle1 q-mt-md">Cargando historial...</div>
        </div>

        <div v-else-if="historial.length === 0" class="text-center q-pa-lg">
          <q-icon name="mdi-clipboard-text-off" size="64px" color="grey-5" />
          <div class="text-subtitle1 text-grey-7 q-mt-md">
            No hay historial disponible para esta línea
          </div>
        </div>

        <div v-else>
          <q-table :rows="historial" :columns="columns" row-key="id" flat bordered :pagination="{ rowsPerPage: 10 }">
            <template v-slot:body-cell-product="props">
              <q-td :props="props">
                <div class="product-info">
                  <q-chip color="secondary" text-color="white" icon="mdi-barcode" size="sm">
                    {{ props.row.code }}
                  </q-chip>
                  <div class="product-details">
                    <div class="product-name">{{ props.row.name_product }}</div>
                    <div class="product-color">{{ props.row.name_color }}</div>
                  </div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-package="props">
              <q-td :props="props">
                <q-chip color="primary" text-color="white" icon="mdi-package-variant" size="sm">
                  {{ props.row.name_package }}
                </q-chip>
              </q-td>
            </template>

            <template v-slot:body-cell-quantity="props">
              <q-td :props="props">
                <div class="quantity-info">
                  <div class="quantity">{{ props.row.quantity }} unidades</div>
                  <div class="weight">{{ props.row.peso }} kg</div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-cart="props">
              <q-td :props="props">
                <q-chip color="orange" text-color="white" icon="mdi-cart" size="sm">
                  {{ props.row.cod_cart }}
                </q-chip>
              </q-td>
            </template>

            <template v-slot:body-cell-status="props">
              <q-td :props="props">
                <q-chip :color="props.row.tranferred === 1 ? 'green' : 'orange'" text-color="white"
                  :icon="props.row.tranferred === 1 ? 'mdi-check-circle' : 'mdi-clock'" size="sm">
                  {{ props.row.tranferred === 1 ? 'Transferido' : 'En proceso' }}
                </q-chip>
              </q-td>
            </template>

            <template v-slot:body-cell-dates="props">
              <q-td :props="props">
                <div class="dates-info">
                  <div class="created-date">
                    <q-icon name="mdi-calendar-plus" size="14px" class="q-mr-xs" />
                    {{ formatDate(props.row.created_at) }}
                  </div>
                  <div v-if="props.row.traslate_at" class="transfer-date">
                    <q-icon name="mdi-calendar-check" size="14px" class="q-mr-xs" />
                    {{ formatDate(props.row.traslate_at) }}
                  </div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-attempts="props">
              <q-td :props="props">
                <q-badge :color="props.row.attempts > 0 ? 'red' : 'green'" :label="props.row.attempts" />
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
import { useQuasar } from 'quasar';
const $q = useQuasar();

const props = defineProps({
  modal: Boolean,
  lineData: Object,
});

const { modal, lineData } = toRefs(props);
const emit = defineEmits(["close"]);

const loading = ref(false);
const historial = ref([]);
const selectedDate = ref('');

const columns = [
  {
    name: 'product',
    label: 'Producto',
    align: 'left',
    field: 'name_product',
    sortable: true
  },
  {
    name: 'package',
    label: 'Empaque',
    align: 'center',
    field: 'name_package',
    sortable: true
  },
  {
    name: 'quantity',
    label: 'Cantidad/Peso',
    align: 'center',
    field: 'quantity',
    sortable: true
  },
  {
    name: 'cart',
    label: 'Código Carrito',
    align: 'center',
    field: 'cod_cart',
    sortable: true
  },
  {
    name: 'status',
    label: 'Estado',
    align: 'center',
    field: 'tranferred',
    sortable: true
  },
  {
    name: 'dates',
    label: 'Fechas',
    align: 'center',
    field: 'created_at',
    sortable: true
  },
  {
    name: 'attempts',
    label: 'Intentos',
    align: 'center',
    field: 'attempts',
    sortable: true
  }
];

const getHistorialLinea = async (lineId, date = null) => {
  if (!lineId) return;

  loading.value = true;
  try {
    let url = `convertidora/productionLinesHistory/${lineId}`;

    // Agregar parámetro de fecha si existe
    if (date) {
      url += `?date=${date}`;
    }

    const response = await api.get(url);
    if (response.status === 200) {
      historial.value = response.data;
    }
  } catch (error) {
    console.error('Error al cargar historial:', error);
    historial.value = [];
  } finally {
    loading.value = false;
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

const applyDateFilter = () => {
  if (!lineData.value) return;
  getHistorialLinea(lineData.value.id, selectedDate.value);
};

const clearDateFilter = () => {
  selectedDate.value = '';
  if (lineData.value) {
    getHistorialLinea(lineData.value.id);
  }
};

watch(modal, (newVal) => {
  if (newVal && lineData.value) {
    // Limpiar filtros al abrir el modal
    selectedDate.value = '';
    getHistorialLinea(lineData.value.id);
  }
});
</script>

<style lang="scss" scoped>
.product-info {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .product-details {
    margin-top: 4px;

    .product-name {
      font-weight: 600;
      font-size: 13px;
    }

    .product-color {
      font-size: 11px;
      color: #666;
    }
  }
}

.quantity-info {
  text-align: center;

  .quantity {
    font-weight: 600;
    color: #1976d2;
  }

  .weight {
    font-size: 12px;
    color: #666;
  }
}

.dates-info {
  font-size: 12px;

  .created-date {
    color: #666;
    margin-bottom: 2px;
  }

  .transfer-date {
    color: #4caf50;
  }
}

.filter-section {
  background-color: #f8f9fa;
  border-bottom: 1px solid #e0e0e0;
}

.date-inputs {
  .q-field {
    .q-field__control {
      border-radius: 6px;
    }
  }
}

.filter-buttons {
  .q-btn {
    min-width: 80px;
  }
}

.active-filters {
  .q-chip {
    font-size: 12px;
  }
}
</style>
