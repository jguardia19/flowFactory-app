<template>
  <q-table
    title=""
    :rows="historial"
    :columns="columns"
    row-key="name"
    :filter="buscar"
    :rows-per-page-options="[20, 40]"
  >
    <template v-slot:top>
      <div class="col-6 q-table__title">
        INGRESOS {{ actualdate }}
        <q-icon name="mdi-cash-plus" color="primary" size="32px" />
      </div>
      <div class="col-3 q-px-md">
        <q-input label="Buscar..." outlined v-model="buscar">
          <template v-slot:append>
            <q-icon
              v-if="buscar !== ''"
              name="close"
              @click="buscar = ''"
              class="cursor-pointer"
            />
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-3 q-px-md">
        <q-input
          type="date"
          label="Buscar por fecha"
          v-model="actualdate"
          @change="buscarDatos(actualdate)"
          outlined
        ></q-input>
      </div>
      <q-space />
    </template>
    <template v-slot:body-cell-tipo_ingreso="props">
      <q-td :props="props">
        <div>
          <q-chip outline :class="`ti-${props.row.icon}`">
            <q-icon :name="props.row.icon" size="20px" class="q-mr-sm"></q-icon>
            {{ props.row.name_type_income }}
          </q-chip>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-monto="props">
      <q-td :props="props">
        <div>
          <q-chip color="primary">
            {{ moneyFormated(props.row.amount) }}
          </q-chip>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-date_op="props">
      <q-td :props="props">
        <div>
          <span> {{ dateFormate(props.row.operation_at) }} </span>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-date="props">
      <q-td :props="props">
        <div>
          <span> {{ dateFormate(props.row.created_at) }} </span>
        </div>
      </q-td>
    </template>

    <template v-slot:body-cell-actions="props">
      <q-td :props="props">
        <div>
          <q-btn flat round color="negative" icon="mdi-delete">
            <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
              Eliminar registro
            </q-tooltip>
          </q-btn>
          <q-btn flat round color="primary" icon="mdi-eye">
            <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
              Ver detalle de ingreso
            </q-tooltip>
          </q-btn>
        </div>
      </q-td>
    </template>
  </q-table>
</template>

<script setup>
import { onMounted, ref, toRefs } from "vue";
import { dateFormate } from "src/filterDate";
import { moneyFormated } from "src/filterMoney";

const props = defineProps({
  historial: Array,
});

const { historial } = toRefs(props);
const emit = defineEmits(["buscarData"]);

const actualdate = ref("");
onMounted(() => {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  actualdate.value = formattedDate;
});

const buscar = ref("");
const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "tipo_ingreso",
    align: "center",
    label: "Tipo de Ingreso",
    field: "tipo_ingreso",
    sortable: true,
  },
  {
    name: "monto",
    align: "center",
    label: "Monto",
    field: "monto",
    sortable: true,
  },
  {
    name: "type_payment",
    align: "center",
    label: "Tipo de pago",
    field: "type_payment",
    sortable: true,
  },
  {
    name: "reference",
    align: "center",
    label: "Referencia",
    field: "reference",
    sortable: true,
  },
  {
    name: "nameClient",
    align: "center",
    label: "Cliente",
    field: "nameClient",
    sortable: true,
  },
  {
    name: "name_bank",
    align: "center",
    label: "Cuenta",
    field: "name_bank",
    sortable: true,
  },
  {
    name: "date_op",
    align: "center",
    label: "Fecha de operación",
    field: "date_op",
    sortable: true,
  },
  {
    name: "date",
    align: "center",
    label: "Fecha de creación",
    field: "date",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

const buscarDatos = (date) => emit("buscarData", date);
</script>

<style lang="scss">
.ti-mdi-account-cash {
  color: $purple-8 !important;
}

.ti-mdi-cash-refund {
  color: $cyan-8 !important;
}

.ti-mdi-recycle {
  color: $light-green-9 !important;
}

.ti-mdi-truck-delivery {
  color: $amber-10 !important;
}

.ti-mdi-account-credit-card {
  color: $deep-orange-7 !important;
}

.ti-mdi-cash-multiple {
  color: $indigo-9 !important;
}
</style>
