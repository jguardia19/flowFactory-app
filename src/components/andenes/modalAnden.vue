<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-warehouse"></q-icon> CREAR NUEVO ANDEN
        </div>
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
              type="text"
              outlined
              label="Nombre de Anden"
              v-model="datos.name"
              class="q-mb-md"
              disable
            >
              <template v-slot:label>
                <q-icon name="mdi-warehouse" color="secondary" size="24px" />
                Nombre de Anden
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn
          label="crear
        "
          color="secondary"
          @click="emit('save')"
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
});

const { datos, modal } = toRefs(props);
const emit = defineEmits(["close", "save"]);
</script>

<style></style>
