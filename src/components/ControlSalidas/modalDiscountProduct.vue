<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">SALIDA DE: {{ producto }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-select class="q-mt-lg" outlined :options="LineProduction" option-value="id" option-label="name"
              emit-value map-options v-model="datos.id_production_line" label="Selecciona Linea de Producción">
              <template v-slot:label>
                <q-icon name="mdi-cogs" color="secondary" size="24px" />
                Selecciona Linea de Produccioón
              </template>
            </q-select>

            <q-input class="q-mt-md" type="number" outlined :suffix="getUnidad(tipo)" v-model="datos.amount"
              :label="`Agregar Cantidad en ${getUnidad(tipo)}`"></q-input>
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
  LineProduction: Array,
  producto: String,
  tipo: Number,
});

const { datos, modal, LineProduction, producto } = toRefs(props);

const emit = defineEmits(["close"]);

const getUnidad = (tipo) => {
  if (tipo === 1) return "Pz";
  if (tipo === 2) return "KG";
  if (tipo === 3) return "TON";
  if (tipo === 4) return "Metros";
  return "";
};
</script>

<style lang="scss"></style>
