<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12">
            <q-input
              outlined
              label="codigo"
              v-model="datos.codigo"
              class="q-mb-md"
            ></q-input>
            <q-input outlined label="nombre" v-model="datos.nombre"></q-input>
            <q-select
              class="q-mt-lg"
              outlined
              :options="data"
              option-value="id"
              option-label="name"
              emit-value
              map-options
              v-model="datos.typeUnit"
              label="Tipo de Unidad"
            >
              <template v-slot:label>
                <q-icon name="manage_accounts" color="secondary" size="24px" />
                Tipo de Unidad
              </template>
            </q-select>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn
          label="CREAR"
          color="secondary"
          @click="emit('save')"
          v-if="action === 'create'"
        />
        <q-btn label="editar" color="warning" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  title: String,
  action: String,
  datos: Object,
});

const { datos, modal, title, action } = toRefs(props);
//const emit = defineEmits(["close", "save"]);

const emit = defineEmits(["close"]);

const data = [
  { id: 1, name: "KG" },
  { id: 2, name: "TON" },
  { id: 3, name: "Metros" },
];

const proveedores = [
  { id: 1, name: "KG" },
  { id: 2, name: "TON" },
  { id: 3, name: "Metros" },
];
// const closeModal = () => {
//   emit("close");
// };
</script>

<style></style>
