<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-help-circle" size="24px" class="q-mr-sm"></q-icon>
          CONFIRMAR CAMBIO DE ESTATUS
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12 text-center">
            <q-icon
              :name="color.estado ? 'mdi-close-circle' : 'mdi-check-circle'"
              :color="color.estado ? 'negative' : 'positive'"
              size="64px"
              class="q-mb-md"
            ></q-icon>
            <p style="font-size: 18px">
              ¿Estás seguro de cambiar el estatus del color
              <strong>{{ color.name }}</strong> a
              <span :class="color.estado ? 'text-negative' : 'text-positive'">
                <strong>{{
                  color.estado ? "INACTIVO" : "ACTIVO"
                }}</strong> </span
              >?
            </p>
            <p class="text-grey-8">
              Esta acción modificará la disponibilidad del color en el sistema.
            </p>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn
          :label="color.estado ? 'Desactivar' : 'Activar'"
          :color="color.estado ? 'negative' : 'positive'"
          @click="emit('confirm')"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  color: Object,
});

const { modal, color } = toRefs(props);
const emit = defineEmits(["close", "confirm"]);
</script>

<style lang="scss">
.text-negative {
  color: $negative;
}
.text-positive {
  color: $positive;
}
</style>
