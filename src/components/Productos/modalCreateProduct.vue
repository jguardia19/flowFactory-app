<template>
  <q-dialog v-model="modal">
    <q-card style="width: 700px; max-width: 90vw">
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
          <div class="col-6 q-px-md">
            <q-input
              outlined
              label="codigo"
              class="q-mb-md"
              v-model="datos.code"
            >
              <template v-slot:label>
                <q-icon name="mdi-barcode" color="secondary" size="24px" />
                Codigo
              </template>
            </q-input>
            <q-input
              outlined
              label="Descripción"
              class="q-mb-md"
              v-model="datos.description"
            >
              <template v-slot:label>
                <q-icon name="mdi-pencil" color="secondary" size="24px" />
                Descripción
              </template>
            </q-input>
            <q-input
              outlined
              label="Precio 1"
              class="q-mb-md"
              prefix="$"
              v-model="datos.precio_1"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio 1
              </template>
            </q-input>
            <q-input
              outlined
              label="Precio 3"
              class="q-mb-md"
              prefix="$"
              v-model="datos.precio_3"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio 3
              </template>
            </q-input>
            <q-input
              outlined
              label="Precio Costo"
              class="q-mb-md"
              prefix="$"
              v-model="datos.precio_costo"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio Costo
              </template>
            </q-input>
            <q-input
              outlined
              label="Ancho"
              class="q-mb-md"
              prefix="cm"
              v-model="datos.width"
              type="number"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-arrow-expand-horizontal"
                  color="secondary"
                  size="24px"
                />
                Ancho
              </template>
            </q-input>
            <q-input
              outlined
              label="Alto"
              class="q-mb-md"
              prefix="cm"
              type="number"
              v-model="datos.height"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-arrow-expand-vertical"
                  color="secondary"
                  size="24px"
                />
                Alto
              </template>
            </q-input>
          </div>
          <div class="col-6 q-px-md">
            <q-input outlined label="nombre" v-model="datos.name">
              <template v-slot:label>
                <q-icon name="mdi-tag" color="secondary" size="24px" />
                Nombre
              </template>
            </q-input>
            <q-select
              class="q-mt-md"
              outlined
              :options="colores"
              option-value="id"
              option-label="name"
              emit-value
              map-options
              v-model="datos.color_id"
              label="Selecciona color"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-format-color-fill"
                  color="secondary"
                  size="24px"
                />
                Selecciona Color
              </template>
            </q-select>
            <q-input
              outlined
              label="Precio 2"
              class="q-mb-md q-mt-md"
              prefix="$"
              v-model="datos.precio_2"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio 2
              </template>
            </q-input>
            <q-input
              outlined
              label="Precio 4"
              class="q-mb-md"
              prefix="$"
              v-model="datos.precio_4"
            >
              <template v-slot:label>
                <q-icon name="mdi-cash" color="secondary" size="24px" />
                Precio 4
              </template>
            </q-input>
            <q-input
              outlined
              label="Precio"
              class="q-mb-md"
              type="number"
              prefix="kg"
              v-model="datos.peso"
            >
              <template v-slot:label>
                <q-icon
                  name="mdi-weight-kilogram"
                  color="secondary"
                  size="24px"
                />
                Peso
              </template>
            </q-input>
            <q-input
              outlined
              label="Largo"
              class="q-mb-md"
              prefix="cm"
              type="number"
              v-model="datos.large"
            >
              <template v-slot:label>
                <q-icon name="mdi-arrow-expand" color="secondary" size="24px" />
                Largo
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
        <q-btn label="EDITAR" color="warning" @click="emit('updated')" v-else />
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
  colores: Array,
  title: String,
});

const { datos, modal, title, action, colores } = toRefs(props);
const emit = defineEmits(["close", "save"]);
</script>

<style></style>
