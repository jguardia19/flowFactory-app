<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">CONFIRMAR</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <p class="text-h6 text-center">{{ text }}</p>
      </q-card-section>
      <q-separator />
      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="SI" color="positive" @click="emit('saveCoil')" v-if="action === 'extract'" />
        <q-btn label="SI" color="secondary" @click="emit('saveReceive')" v-else-if="action === 'received'" />
        <q-btn label="SI" color="primary" @click="emit('saveReturn')" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  text: String,
  action: String,
});

const { modal, text, action } = toRefs(props);
const emit = defineEmits(["close", "saveCoil", "saveReceive", "saveReturn"]);
</script>

<style></style>
