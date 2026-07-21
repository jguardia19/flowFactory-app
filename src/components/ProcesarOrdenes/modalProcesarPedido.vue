<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">PROCESAR PEDIDO</div>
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
              class="q-mb-md"
              type="number"
              outlined
              label="Costo de Flete"
              v-model="datos.costoFlete"
            >
              <template v-slot:label>
                <q-icon name="mdi-truck" color="secondary" size="24px" />
                Costo de Flete
              </template>
            </q-input>

            <div class="q-gutter-sm q-mt-md">
              <p>¿Posee subsidio?</p>
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.poseeSubsidio"
                :val="true"
                label="SI"
              />
              <q-radio
                checked-icon="task_alt"
                unchecked-icon="panorama_fish_eye"
                v-model="datos.poseeSubsidio"
                :val="false"
                label="NO"
              />
            </div>
            <div v-if="montoExcedido" class="error-message q-mb-md">
              <q-banner class="bg-negative text-white">
                <template v-slot:avatar>
                  <q-icon name="mdi-alert" />
                </template>
                El monto subsidiado no puede ser mayor al costo de flete
              </q-banner>
            </div>
            <q-input
              class="q-mt-md"
              type="number"
              outlined
              label="Monto Subsidiado"
              v-model="datos.montoSubsidiado"
              :disable="!datos.poseeSubsidio"
            >
              <template v-slot:label>
                <q-icon name="mdi-currency-usd" color="secondary" size="24px" />
                Monto Subsidiado
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn
          label="Procesar Venta"
          color="secondary"
          :disable="montoExcedido"
          @click="emit('procesar')"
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
  montoExcedido: Boolean,
});

const { datos, modal } = toRefs(props);
const emit = defineEmits(["close", "procesar"]);
</script>

<style lang="scss"></style>
