<template>
  <q-dialog v-model="modal">
    <q-card style="width: 900px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">Configurar Modules para este Rol</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12">
            <q-table
              title=""
              :rows="modulos"
              :columns="columns"
              row-key="name"
              :rows-per-page-options="[20, 40]"
            >
              <template v-slot:body-cell-name="props">
                <q-td :props="props">
                  <div>
                    <q-chip
                      outline
                      square
                      color="purple"
                      text-color="white"
                      :icon="props.row.module_icon"
                    >
                      {{ props.row.module_name }}
                    </q-chip>
                  </div>
                </q-td>
              </template>
              <template v-slot:body-cell-estado="props">
                <q-td :props="props">
                  <div>
                    <q-chip
                      square
                      :color="props.row.status === 1 ? 'positive' : 'negative'"
                      text-color="white"
                    >
                      <span
                        v-text="props.row.status === 1 ? 'Activo' : 'Inactivo'"
                      ></span>
                    </q-chip>
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                  <div>
                    <q-chip
                      outline
                      :color="props.row.asignado ? 'green-7' : 'negative'"
                      text-color="white"
                      :icon="
                        props.row.asignado ? 'mdi-check-circle' : 'warning'
                      "
                    >
                      <span v-if="props.row.asignado">Asignado</span>
                      <span v-else>Sin Asignar</span>
                    </q-chip>
                    <q-toggle
                      checked-icon="check"
                      v-model="props.row.asignado"
                      color="green"
                      clickeable
                      @click="emit('selected', props.row)"
                      unchecked-icon="clear"
                    />
                  </div>
                </q-td>
              </template>
            </q-table>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions class="text-right">
        <div class="col-12 d-flex justify-end">
          <q-btn
            label="GUARDAR"
            color="secondary"
            @click="emit('save')"
          ></q-btn>
        </div>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  modulos: Array,
  seleccionados: Array,
});

const { datos, modal, modulos, seleccionados } = toRefs(props);
const emit = defineEmits(["close", "save", "updated", "selected"]);

const closeModal = () => {
  emit("close");
};

const columns = [
  {
    name: "module_id",
    align: "center",
    label: "ID",
    field: "module_id",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "Modulo",
    field: "name",
    sortable: true,
  },
  {
    name: "rute",
    align: "center",
    label: "Ruta",
    field: "rute",
    sortable: true,
  },
  {
    name: "estado",
    align: "center",
    label: "Estatus",
    field: "estado",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Asignar", field: "actions" },
];
</script>

<style></style>
