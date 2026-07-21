<template>
  <q-table title="" :rows="historial" :columns="columns" row-key="name" :pagination="{ rowsPerPage: 10 }"
    :rows-per-page-options="[10, 20, 50]">
    <!-- <template v-slot:body-cell-cant="props">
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
    </template> -->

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
    name: "id_storage",
    align: "center",
    label: "ID",
    field: "id_storage",
    sortable: true,
  },
  {
    name: "name_line_production",
    align: "center",
    label: "Linea de Produccion",
    field: "name_line_production",
    sortable: true,
  },
  {
    name: "cod_cart",
    align: "center",
    label: "Carrito",
    field: "cod_cart",
    sortable: true,
  },
  {
    name: "name_product",
    align: "center",
    label: "Producto",
    field: "name_product",
    sortable: true,
  },
  {
    name: "name_packaging",
    align: "center",
    label: "Empaque",
    field: "name_packaging",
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
    name: "peso",
    align: "center",
    label: "Peso",
    field: "peso",
    sortable: true,
  },
  // {
  //   name: "estado",
  //   align: "center",
  //   label: "Estatus",
  //   field: "estado",
  //   sortable: true,
  // },
  {
    name: "created_at",
    align: "center",
    label: "Creado",
    field: "created_at",
    sortable: true,
  },
  {
    name: "traslate_at",
    align: "center",
    label: "Agregado",
    field: "traslate_at",
    sortable: true,
  },
];
</script>

<style></style>
