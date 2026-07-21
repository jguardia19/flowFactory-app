<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">AGREGAR BOLSA O EMPAQUE</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-chip color="secondary" text-color="white">
              <p style="font-size: 18px;margin:0px"> {{ paquete.code }} {{ paquete.name }} </p>
            </q-chip>
            <q-input class="q-mt-md" type="number" outlined label="Cantidad" v-model="datos.amount"></q-input>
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
  paquete: Object
});

const { datos, modal, paquete } = toRefs(props);
//const emit = defineEmits(["close", "save"]);

const emit = defineEmits(["close"]);

const data = [
  { id: 1, name: "Proveedor 1" },
  { id: 2, name: "Proveedor 2" },
  { id: 3, name: "Proveedor 3" },
];

// const closeModal = () => {
//   emit("close");
// };
</script>

<style></style>
