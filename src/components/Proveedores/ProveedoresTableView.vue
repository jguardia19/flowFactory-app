<template>
  <div class="row">
    <div class="col-12">
      <q-table
        title=""
        :rows="proveedores.items || []"
        :columns="columns"
        row-key="id"
        :rows-per-page-options="[20, 40]"
        class="proveedores-table"
      >
        <template v-slot:body-cell-status="props">
          <q-td :props="props">
            <q-chip
              :color="props.row.status ? 'green-7' : 'red-7'"
              text-color="white"
              :icon="props.row.status ? 'mdi-check-circle' : 'mdi-close-circle'"
              size="sm"
            >
              {{ props.row.status ? "Activo" : "Inactivo" }}
            </q-chip>
          </q-td>
        </template>

        <template v-slot:body-cell-type_discharge_id="props">
          <q-td :props="props">
            {{ getDischargeTypeName(props.row.type_discharge_id) }}
          </q-td>
        </template>

        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <div>
              <q-btn flat round color="secondary" icon="mdi-eye">
                <q-tooltip
                  class="bg-amber text-black shadow-4"
                  :offset="[10, 10]"
                >
                  Ver Proveedor
                </q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                color="warning"
                icon="mdi-pencil"
                @click="proveedores.onEdit(props.row)"
              >
                <q-tooltip
                  class="bg-amber text-black shadow-4"
                  :offset="[10, 10]"
                >
                  Editar Proveedor
                </q-tooltip>
              </q-btn>
            </div>
          </q-td>
        </template>

        <template v-slot:no-data>
          <div class="full-width row flex-center q-pa-md">
            <div class="text-center">
              <q-icon
                name="mdi-alert-circle-outline"
                color="grey-7"
                size="48px"
              />
              <p class="text-h6 text-grey-7">No se encontraron proveedores</p>
              <q-btn
                color="primary"
                label="Crear Nuevo Proveedor"
                @click="proveedores.onCreate"
              />
            </div>
          </div>
        </template>
      </q-table>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from "vue";

// Inyectar datos desde el componente padre
const proveedores = inject("proveedores");

// Definición de columnas para la tabla
const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "name_provider",
    align: "left",
    label: "Nombre",
    field: "name_provider",
    sortable: true,
  },
  {
    name: "email",
    align: "left",
    label: "Correo",
    field: "email",
    sortable: true,
  },
  {
    name: "phone",
    align: "center",
    label: "Teléfono",
    field: "phone",
    sortable: true,
  },
  {
    name: "name_service",
    align: "left",
    label: "Servicio",
    field: "name_service",
    sortable: true,
  },
  {
    name: "type_discharge_id",
    align: "center",
    label: "Tipo de Descarga",
    field: "type_discharge_id",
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
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
  },
];

// Función para obtener el nombre del tipo de descarga
const getDischargeTypeName = (id) => {
  if (!id) return "No especificado";
  if (!proveedores.tiposDescarga) return "Cargando...";

  const type = proveedores.tiposDescarga.find((t) => t.id === id);
  return type ? type.name : "Tipo desconocido";
};
</script>

<style lang="scss">
.proveedores-table {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
}
</style>
