<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">AGREGAR MATERIA PRIMA</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-chip class="q-mb-md" color="secondary" text-color="white">
              <p style="margin: 0px; font-size: 18px">
                {{ materia.code }} {{ materia.name }}
              </p>
            </q-chip>
            <q-input outlined label="N° de BL" v-model="datos.num_vl" class="q-mb-md"></q-input>
            <q-input type="number" outlined label="Cantidad" v-model="datos.amount"></q-input>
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
  materia: Object,
});

const { datos, modal, materia } = toRefs(props);
const emit = defineEmits(["close", "save"]);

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
