<template>
  <q-dialog v-model="modal">
    <q-card style="width: 800px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">{{ title }}</div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <div class="q-gutter-sm">
              <p>Selecciona tipo de transporte:</p>
              <q-radio v-model="datos.name" checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Torton"
                label="Torton" />
              <q-radio v-model="datos.name" checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Trailer"
                label="Trailer" />
              <q-radio v-model="datos.name" checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Otro"
                label="Otro" />
            </div>
          </div>
          <div class="col-6 q-px-sm">
            <q-select class="q-mb-md" outlined :options="serviceTransporter" option-value="id" option-label="name"
              emit-value map-options v-model="datos.service_id" label="Selecciona Servicio de transporte"
              hint="opcional">
              <template v-slot:label>
                <q-icon name="mdi-truck" color="secondary" size="24px" />
                Seleccionar Servicio de Transporte
              </template>
            </q-select>
          </div>
          <div class="col-6 q-px-sm">
            <q-input class="q-mb-sm" outlined v-model="datos.marca" label="" hint="opcional">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Marca:
              </template>
            </q-input>
          </div>
          <div class="col-6 q-px-sm">
            <q-input class="q-mb-sm" outlined v-model="datos.modelo" label="" hint="opcional">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Modelo:
              </template>
            </q-input>
          </div>
          <div class="col-6 q-px-sm">
            <q-input type="number" class="q-mb-sm" outlined v-model="datos.large" label="" hint="opcional" suffix="mt">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Largo de la carga(metros):
              </template>
            </q-input>
          </div>
          <div class="col-6 q-px-sm">
            <q-input type="number" class="q-mb-sm" outlined v-model="datos.width" label="" hint="opcional" suffix="mt">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Anchura de la carga(metros):
              </template>
            </q-input>
          </div>
          <div class="col-6 q-px-sm">
            <q-input type="number" class="q-mb-sm" outlined v-model="datos.height" label="" hint="opcional" suffix="mt">
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Altura de la carga(metros):
              </template>
            </q-input>
          </div>
          <div class="col-6">
            <q-chip icon-right="mdi-truck-minus" color="secondary" text-color="white">
              Capacidad Carga: {{ capacity }}
            </q-chip>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="CREAR" color="secondary" @click="emit('save')" v-if="accion === 'add'" />
        <q-btn label="editar" color="warning" @click="emit('updated')" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  title: String,
  accion: String,
  datos: Object,
  serviceTransporter: Array,
  capacity: String
});

const { datos, modal, title, action, serviceTransporter, capacity } = toRefs(props);
const emit = defineEmits(["close", "save", "updated"]);
</script>

<style></style>
