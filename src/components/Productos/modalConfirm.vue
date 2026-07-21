<template>
  <q-dialog v-model="modal">
    <q-card style="width: 700px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6"><q-icon name="mdi-check"></q-icon> CONFIRMAR</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12 text-center">
            <h3 style="margin: 0px; font-size: 35px">
              ESTAS SEGURO DE ENVIAR?
            </h3>
            <p style="font-size: 25px">{{ datos.quantity }} paquetes de</p>
            <p style="font-size: 25px" class="text-secondary">
              {{ producto.code }} -- {{ producto.name }}
            </p>
            <p style="font-size: 28px">
              <q-icon name="mdi-package-variant">
                Empaque: {{ paquete.name }}
              </q-icon>
            </p>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn
          flat
          label="Cancelar"
          color="negative"
          @click="emit('close')"
          style="width: 45%"
        />
        <q-btn
          label="SI"
          color="secondary"
          @click="emit('save')"
          style="width: 45%"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  producto: Object,
  paquete: Object,
});

const { datos, modal, producto, paquete } = toRefs(props);
const emit = defineEmits(["close", "save"]);
</script>

<style></style>
