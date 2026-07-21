<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">CONFIRMAR RETORNO</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <p class="text-h6 text-center">Estas seguro de retornar la bobina {{ code }} al inventario?</p>
      </q-card-section>
      <q-separator />
      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="SI" color="secondary" @click="emit('return')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  code: String,
});

const { modal, code } = toRefs(props);
const emit = defineEmits(["close", "return"]);

</script>

<style></style>
