<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">CONFIRMAR</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12 text-center">
            <p style="font-size: 20px">
              Estas Seguro de Cancelar este pedido : <strong>{{ num_orden }}</strong>
            </p>
          </div>
          <div class="col-12 text-center">
            <p style="font-size: 20px">
              Anden : <strong>{{ anden }}</strong>
            </p>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="NO" color="negative" @click="emit('close')" />
        <q-btn label="SI" color="secondary" @click="emit('save')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  num_orden: String,
  anden: String,
});

const { modal, num_orden, anden } = toRefs(props);
    const emit = defineEmits(["close", "save"]);
</script>

<style></style>
    