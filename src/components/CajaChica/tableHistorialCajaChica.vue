<template>
  <q-table :rows="historial" :columns="columns" row-key="id" :loading="loading"
    :rows-per-page-options="[10, 25, 50, 100]" :pagination="{ rowsPerPage: 25 }" flat bordered>
    <template v-slot:top>
      <div class="col-12 row items-center q-gutter-md">
        <div class="col-12 col-md-4">
          <div class="text-h6 text-primary">
            <q-icon name="mdi-cash-register" size="24px" class="q-mr-sm" />
            Movimientos de Caja Chica
          </div>
        </div>

        <div class="col-12 col-md-3">
          <q-input v-model="selectedDate" type="date" outlined dense label="Filtrar por fecha" bg-color="white"
            @change="applyDateFilter">
            <template v-slot:prepend>
              <q-icon name="mdi-calendar" color="primary" />
            </template>
            <template v-slot:append>
              <q-icon v-if="selectedDate" name="close" @click="clearDateFilter" class="cursor-pointer" />
            </template>
          </q-input>
        </div>

        <div class="col-12 col-md-3 text-right">
          <q-input outlined dense debounce="300" v-model="filter" placeholder="Buscar..." class="search-input">
            <template v-slot:append>
              <q-icon name="mdi-magnify" />
            </template>
          </q-input>
        </div>
      </div>

      <!-- Chip de fecha seleccionada -->
      <div class="row q-mt-sm" v-if="selectedDate">
        <div class="col-12">
          <q-chip removable @remove="clearDateFilter" color="primary" text-color="white" icon="mdi-calendar">
            Fecha: {{ formatDateShort(selectedDate) }}
          </q-chip>
        </div>
      </div>
    </template>

    <template v-slot:body-cell-id="props">
      <q-td :props="props">
        <q-chip color="grey-3" text-color="grey-8" size="sm">
          #{{ props.row.id }}
        </q-chip>
      </q-td>
    </template>

    <template v-slot:body-cell-type_transaction="props">
      <q-td :props="props">
        <q-chip :color="getTypeColor(props.row.type_transaction)" text-color="white"
          :icon="getTypeIcon(props.row.type_transaction)">
          {{ formatType(props.row.type_transaction) }}
        </q-chip>
      </q-td>
    </template>

    <template v-slot:body-cell-amount="props">
      <q-td :props="props">
        <div class="text-weight-bold text-positive" style="font-size: 16px">
          ${{ formatMoney(props.row.amount) }}
        </div>
      </q-td>
    </template>

    <template v-slot:body-cell-reference="props">
      <q-td :props="props">
        <div v-if="props.row.reference">
          <q-icon name="mdi-note-text" size="16px" class="q-mr-xs text-grey-6" />
          {{ props.row.reference }}
        </div>
        <div v-else class="text-grey-5 text-italic">
          Sin referencia
        </div>
      </q-td>
    </template>

    <template v-slot:body-cell-created_at="props">
      <q-td :props="props">
        <div>
          <div class="text-weight-medium">
            <q-icon name="mdi-calendar" size="16px" class="q-mr-xs" />
            {{ formatDate(props.row.created_at) }}
          </div>
          <div class="text-caption text-grey-6">
            <q-icon name="mdi-clock-outline" size="14px" class="q-mr-xs" />
            {{ formatTime(props.row.created_at) }}
          </div>
        </div>
      </q-td>
    </template>

    <template v-slot:body-cell-actions="props">
      <q-td :props="props">
        <div class="q-gutter-xs">
          <q-btn flat round dense color="warning" icon="mdi-pencil" @click="emit('edit', props.row)">
            <q-tooltip class="bg-warning">Editar</q-tooltip>
          </q-btn>
          <q-btn flat round dense color="negative" icon="mdi-delete" @click="emit('delete', props.row)">
            <q-tooltip class="bg-negative">Eliminar</q-tooltip>
          </q-btn>
        </div>
      </q-td>
    </template>

    <template v-slot:no-data>
      <div class="full-width row flex-center text-grey-5 q-gutter-sm q-pa-lg">
        <q-icon name="mdi-inbox" size="48px" />
        <span class="text-h6">No hay movimientos registrados</span>
      </div>
    </template>
  </q-table>
</template>

<script setup>
import { ref } from "vue";
import { date } from "quasar";

const props = defineProps({
  historial: Array,
  loading: Boolean,
});

const emit = defineEmits(["filterByDate", "edit", "delete"]);

const filter = ref("");
const selectedDate = ref("");

const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "type_transaction",
    align: "center",
    label: "Tipo de Transacción",
    field: "type_transaction",
    sortable: true,
  },
  {
    name: "amount",
    align: "center",
    label: "Monto",
    field: "amount",
    sortable: true,
  },
  {
    name: "reference",
    align: "left",
    label: "Referencia",
    field: "reference",
    sortable: true,
  },
  {
    name: "created_at",
    align: "center",
    label: "Fecha de Creación",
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

// Aplicar filtro por fecha
const applyDateFilter = () => {
  if (selectedDate.value) {
    emit("filterByDate", selectedDate.value);
  }
};

// Limpiar filtro de fecha
const clearDateFilter = () => {
  selectedDate.value = "";
  emit("filterByDate", null);
};

// Formatear fecha corta
const formatDateShort = (dateString) => {
  if (!dateString) return "";
  return date.formatDate(dateString, "DD/MM/YYYY");
};

// Formatear dinero
const formatMoney = (amount) => {
  if (!amount && amount !== 0) return "0.00";
  return parseFloat(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

// Formatear fecha
const formatDate = (dateString) => {
  if (!dateString) return "Sin fecha";
  return date.formatDate(dateString, "DD/MM/YYYY");
};

// Formatear hora
const formatTime = (dateString) => {
  if (!dateString) return "";
  return date.formatDate(dateString, "HH:mm:ss");
};

// Formatear tipo de transacción
const formatType = (type) => {
  const types = {
    caja_efectivo: "Caja de Efectivo",
    Efectivo: "Efectivo",
    Transferencia: "Transferencia",
  };
  return types[type] || type;
};

// Color según tipo
const getTypeColor = (type) => {
  const colors = {
    caja_efectivo: "blue",
    Efectivo: "green",
    Transferencia: "purple",
  };
  return colors[type] || "grey";
};

// Icono según tipo
const getTypeIcon = (type) => {
  const icons = {
    caja_efectivo: "mdi-cash-register",
    Efectivo: "mdi-cash",
    Transferencia: "mdi-bank-transfer",
  };
  return icons[type] || "mdi-cash";
};
</script>

<style lang="scss" scoped>
.search-input {
  max-width: 300px;
}

.q-table {
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
}
</style>
