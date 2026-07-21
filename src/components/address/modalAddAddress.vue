<template>
  <q-dialog v-model="modal">
    <q-card style="width: 550px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black"
      >
        <div class="row">
          <div class="col-12">
            <q-select
              outlined
              :options="estados"
              map-options
              v-model="datos.state"
              label="Selecciona Estado"
            >
              <template v-slot:label>
                <q-icon name="mdi-map" color="secondary" size="24px" />
                Selecciona Estado
              </template>
            </q-select>
            <q-input
              class="q-mt-sm"
              outlined
              label="Ciudad"
              v-model="datos.city"
            >
              <template v-slot:label>
                <q-icon name="mdi-city" color="secondary" size="24px" />
                Ciudad
              </template>
            </q-input>
            <q-input
              class="q-mt-sm"
              outlined
              label="Codigo Postal"
              mask="#####"
              unmasked-value
              hint="00000"
              v-model="datos.codigo_postal"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-credit-card-marker-outline"
                  color="secondary"
                  size="24px"
                />
                Codigo Postal
              </template>
            </q-input>
            <q-input
              class="q-mt-sm"
              outlined
              label="Dirección"
              v-model="datos.address"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-map-marker-path"
                  color="secondary"
                  size="24px"
                />
                Dirección
              </template>
            </q-input>
            <q-input
              class="q-mt-sm"
              outlined
              label="Referencia"
              v-model="datos.reference"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-map-marker-account-outline"
                  color="secondary"
                  size="24px"
                />
                Referencia
              </template>
            </q-input>
            <q-input
              class="q-mt-sm"
              outlined
              label="Telefono"
              v-model="datos.phone"
              prefix="+52"
              mask="### - ### ####"
              unmasked-value
              hint="+52 000-000 0000"
            >
              <template v-slot:label>
                <q-icon name="mdi-phone" color="secondary" size="24px" />
                Telefono
              </template>
            </q-input>

            <!-- <q-file outlined bottom-slots v-model="model" label="Logo" counter>
              <template v-slot:prepend>
                <q-icon
                  name="cloud_upload"
                  @click.stop.prevent
                  color="secondary"
                />
              </template>
              <template v-slot:append>
                <q-icon
                  name="close"
                  @click.stop.prevent="model = null"
                  class="cursor-pointer"
                />
              </template>

              <template v-slot:hint> Opcional </template>
            </q-file> -->
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn
          label="CREAR"
          color="secondary"
          @click="emit('save')"
          v-if="action === 'add'"
        />
        <q-btn label="editar" color="warning" v-else @click="emit('updated')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  title: String,
  action: String,
  datos: Object,
});

const model = ref(null);

const { datos, modal, title, action } = toRefs(props);
const emit = defineEmits(["close", "save"]);

const estados = ref([
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de Mexico",
  "Coahuila de Zaragoza",
  "Colima",
  "Durango",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Estado de México",
  "Michoacán de Ocampo",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
]);
</script>

<style></style>
