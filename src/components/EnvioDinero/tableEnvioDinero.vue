<template>
  <q-table title="" :rows="historial" :columns="columns" row-key="name" :rows-per-page-options="[10, 40]">
    <template v-slot:body-cell-movimiento="props">
      <q-td :props="props">
        <div>
          <div>
            <q-chip :color="props.row.type_movement === 1 ? 'positive' : 'negative'" icon="mdi-factory"
              text-color="white" :label="props.row.type_movement === 1 ? 'Convertidora' : 'Supernova'
                ">
            </q-chip>
            <q-icon name="mdi-chevron-right" size="20px" color="secondary"></q-icon>
            <q-icon name="mdi-cash-fast" class="icon" size="20px" color="secondary"></q-icon>
            <q-chip :color="props.row.type_movement === 2 ? 'positive' : 'negative'" icon="mdi-factory"
              text-color="white" :label="props.row.type_movement === 2 ? 'Convertidora' : 'Supernova'
                ">
            </q-chip>
          </div>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-monto="props">
      <q-td :props="props">
        <div>
          <q-chip color="secondary" outline icon="mdi-cash">
            {{ moneyFormated(props.row.amount) }}
          </q-chip>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-banco="props">
      <q-td :props="props">
        <div>
          <q-chip square>
            <q-avatar color="purple" text-color="white">
              <q-icon name="mdi-bank"></q-icon>
            </q-avatar>
            <span v-text="props.row.bank === '' || props.row.bank === null ? 'N/A' : props.row.bank"></span>
          </q-chip>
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
          <q-btn flat round color="primary" icon="mdi-eye">
            <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
              Ver detalle de traslado
            </q-tooltip>
          </q-btn>
        </div>
      </q-td>
    </template>
  </q-table>
</template>

<script setup>
import { dateFormate } from "src/filterDate";
import { moneyFormated } from "src/filterMoney";
import { ref } from "vue";
const props = defineProps({
  historial: Array,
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
    name: "movimiento",
    align: "center",
    label: "Tipo de movimiento",
    field: "movimiento",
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
    name: "banco",
    align: "center",
    label: "Banco",
    field: "banco",
    sortable: true,
  },
  {
    name: "transaction_type",
    align: "center",
    label: "Tipo de Operación",
    field: "transaction_type",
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
    name: "date",
    align: "center",
    label: "Fecha",
    field: "date",
    sortable: true,
  },
  {
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
    sortable: true,
  },
];
</script>

<style lang="scss"></style>
