<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-file-tree"></q-icon> {{ title }}
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <q-input type="text" outlined label="Nombre de Linea de Produccion" v-model="datos.name"
              class="q-mb-md"></q-input>
            <q-input type="textarea" outlined label="Descipción" v-model="datos.description" class="q-mb-md"></q-input>
            <q-toggle v-model="datos.status" :true-value="1" :false-value="0"
              :label="datos.status === 1 ? 'Activa' : 'Inactiva'" color="secondary" />
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="editar" color="warning" @click="emit('updated')" v-if="action === 'edit'" />
        <q-btn label="agregar" color="secondary" @click="emit('save')" v-else />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  action: String,
  title: String,
});

const { datos, modal, materia } = toRefs(props);
const emit = defineEmits(["close", "save", "updated"]);
</script>

<style></style>
