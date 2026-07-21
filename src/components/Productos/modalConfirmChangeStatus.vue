<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">CONFIRMAR CAMBIO DE ESTATUS</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>
      <q-card-section>
        <p class="text-h6   text-center">Estas seguro de cambiar el estatus del producto?
        </p>
        <p class="text-weight text-center"> <q-icon name="mdi-barcode"></q-icon> Codigo: {{ product.code }}</p>
        <p class="text-weight text-center"><q-icon name="mdi-cube"></q-icon> Nombre: {{ product.name }}</p>
        <p class="text-weight text-center"><q-icon name="mdi-pencil"></q-icon> Descripción: {{ product.description }}
        </p>
      </q-card-section>
      <q-separator />
      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="Confirmar" color="secondary" @click="emit('confirm')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  product: Object,
});

const { modal, product } = toRefs(props);
const emit = defineEmits(["close", "confirm"]);
</script>

<style></style>
