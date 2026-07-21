<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">CONFIRMAR CAMBIO DE ESTATUS</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12 text-center">
            <p style="font-size: 18px">
              ¿Estás seguro de cambiar el estatus del vendedor
              <strong>{{ vendedor.name_user }}</strong> a
              <span :class="vendedor.estatus ? 'text-negative' : 'text-positive'">
                <strong>{{
                  vendedor.estatus ? "INACTIVO" : "ACTIVO"
                  }}</strong> </span>?
            </p>
          </div>
        </div>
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
  vendedor: Object,
});

const { modal, vendedor } = toRefs(props);
const emit = defineEmits(["close", "confirm"]);

</script>

<style></style>
