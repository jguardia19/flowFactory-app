<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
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
              class="q-mb-md"
              outlined
              v-model="datos.nameClient"
              label=""
            >
              <template v-slot:label>
                <q-icon name="mdi-account" color="secondary" size="24px" />
                Nombre del Cliente:
              </template>
            </q-input>
            <q-input class="q-mb-md" outlined v-model="datos.email" label="">
              <template v-slot:label>
                <q-icon name="mdi-email" color="secondary" size="24px" />
                Correo:
              </template>
            </q-input>
            <q-input class="q-mb-md" outlined v-model="datos.phone" label="">
              <template v-slot:label>
                <q-icon name="mdi-phone" color="secondary" size="24px" />
                Telefono:
              </template>
            </q-input>
            <q-input class="q-mb-md" outlined v-model="datos.rfc" label="">
              <template v-slot:label>
                <q-icon name="mdi-card" color="secondary" size="24px" />
                RFC:
              </template>
            </q-input>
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
  action: String,
  datos: Object,
});

const { datos, modal, title, action } = toRefs(props);
const emit = defineEmits(["close", "save", "updated"]);
</script>

<style></style>
