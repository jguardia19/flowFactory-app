<template>
  <q-dialog v-model="modal">
    <q-card style="width: 1000px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">AGREGAR MATERIA PRIMA</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-6 q-px-sm">
            <q-input
              label="N° de BL"
              outlined
              v-model="datos.num_bl"
              v-focus
            ></q-input>
          </div>
        </div>
        <div class="row q-mt-sm">
          <div class="col-3 q-px-sm">
            <q-input
              outlined
              label="Peso"
              v-model="bobina.weight"
              suffix="Kg"
              @keyup.enter="emit('add', bobina)"
            ></q-input>
          </div>
          <div class="col-3 q-px-sm">
            <q-input
              outlined
              label="Ancho"
              v-model="bobina.wide"
              suffix="Cm"
            ></q-input>
          </div>
          <div class="col-2 q-px-sm">
            <q-input
              outlined
              label="Calibre"
              v-model="bobina.caliper"
              suffix="g"
            ></q-input>
          </div>
          <div class="col-2 q-px-sm">
            <q-input outlined label="Capas" v-model="bobina.layer"></q-input>
          </div>
          <div class="col-2 q-px-sm">
            <q-btn
              label="Agregar"
              color="positive"
              class="q-mt-sm"
              @click="emit('add', bobina)"
            ></q-btn>
          </div>
        </div>
        <div class="row q-mt-md">
          <div class="col-12">
            <q-table
              title=""
              :rows="datos.bobinas"
              :columns="columns"
              row-key="name"
            >
              <template v-slot:body-cell-num="props">
                <q-td :props="props">
                  <div>{{ props.row.index }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                  <div>
                    <q-btn flat round color="warning" icon="mdi-pencil">
                      <q-tooltip
                        class="bg-amber text-black shadow-4"
                        :offset="[10, 10]"
                      >
                        editar
                      </q-tooltip>
                    </q-btn>
                    <q-btn flat round color="negative" icon="mdi-delete-empty" @click="emit('delete', props.row)">
                      <q-tooltip
                        class="bg-amber text-black shadow-4"
                        :offset="[10, 10]"
                      >
                        eliminar
                      </q-tooltip>
                    </q-btn>
                  </div>
                </q-td>
              </template>
            </q-table>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="agregar" color="secondary" @click="emit('save')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  bobina: Array,
});

const { datos, modal, bobina } = toRefs(props);
const emit = defineEmits(["close", "save", "add", "delete"]);

// const closeModal = () => {
//   emit("close");
// };

const columns = [
  {
    name: "num",
    align: "center",
    label: "#",
    field: "num",
    sortable: true,
  },
  {
    name: "weight",
    align: "center",
    label: "PESO(KG)",
    field: "weight",
    sortable: true,
  },
  {
    name: "wide",
    align: "center",
    label: "ANCHO(CM)",
    field: "wide",
    sortable: true,
  },
  {
    name: "caliper",
    align: "center",
    label: "CALIBRE(g)",
    field: "caliper",
    sortable: true,
  },
  {
    name: "layer",
    align: "center",
    label: "CAPAS",
    field: "layer",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];
</script>

<style></style>
