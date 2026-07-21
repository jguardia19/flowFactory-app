<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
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
            <q-input
              outlined
              type="text"
              v-model="datos.name"
              label="Nombre del tipo de Usuario"
              :disable="action === 'edit'"
            ></q-input>
            <q-input
              outlined
              class="q-mt-sm"
              type="text"
              v-model="datos.description"
              label="Descripción del Usuario"
            ></q-input>
            <div class="q-gutter-sm q-mt-md">
              <p>Selecciona Estatus:</p>
              <q-radio v-model="datos.status" :val="1" label="Activo" />
              <q-radio v-model="datos.status" :val="0" label="Inactivo" />
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="closeModal()" />
        <q-btn
          label="CREAR"
          color="primary"
          @click="emit('save')"
          v-if="action === 'add'"
        />
        <q-btn
          label="EDITAR"
          color="secondary"
          @click="emit('updated')"
          v-else
        />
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

const { datos, modal, title, action } = toRefs(props);
const emit = defineEmits(["close", "save", "updated"]);

const closeModal = () => {
  emit("close");
};
</script>

<style></style>
