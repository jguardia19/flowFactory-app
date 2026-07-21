<template>
  <q-table title="" :rows="historial" :columns="columns" row-key="name">
    <template v-slot:body-cell-cant="props">
      <q-td :props="props">
        <div>
          <span> {{ props.row.amount }}KG </span>
        </div>
      </q-td>
    </template>
    <template v-slot:body-cell-codigo="props">
      <q-td :props="props">
        <div>
          <q-chip color="secondary" text-color="white" icon="mdi-barcode">
            {{ props.row.code }}
          </q-chip>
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
import { ref } from "vue";
const props = defineProps({
  historial: Array,
});

const buscar = ref("");
const columns = [
  {
    name: "id_history",
    align: "center",
    label: "ID",
    field: "id_history",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "Materia Prima",
    field: "name",
    sortable: true,
  },
  {
    name: "codigo",
    align: "center",
    label: "Codigo",
    field: "codigo",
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
    name: "num_vl",
    align: "center",
    label: "N° de BL",
    field: "num_vl",
    sortable: true,
  },
  {
    name: "created_at",
    align: "center",
    label: "Fecha de creación",
    field: "created_at",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];
</script>

<style></style>
