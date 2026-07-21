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
              class="q-mb-md"
              type="text"
              v-model="datos.name"
              label="Nombre del Modulo"
            ></q-input>
            <q-input
              outlined
              class="q-mb-md"
              type="text"
              v-model="datos.desciption"
              label="Descripción del Modulo"
            ></q-input>
            <q-input
              outlined
              class="q-mb-md"
              type="text"
              v-model="datos.rute"
              label="ruta"
              prefix="/"
              hint="/nombreRuta"
            ></q-input>
            <div
              class="select-icon"
              v-if="datos.icon === ''"
              @click="emit('selected')"
            >
              <p>Selecciona el icono</p>
              <span>Agregar</span>
            </div>
            <div class="icon-seleccionado" v-else>
              <q-icon :name="datos.icon"></q-icon>
              <q-btn
                flat
                round
                icon="mdi-close"
                class="btn-delete"
                @click="emit('selected')"
              ></q-btn>
            </div>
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
const emit = defineEmits(["close", "save", "updated", "selected"]);

const closeModal = () => {
  emit("close");
};
</script>

<style lang="scss">
.select-icon {
  width: 100%;
  height: 50px;
  border: 1px solid #d3d3d3;
  border-radius: 5px;
  padding: 12px;
  font-style: italic;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  &:hover {
    background-color: $primary;
  }
}
.icon-seleccionado {
  width: 20%;
  margin: auto;
  height: 60px;
  background-color: $primary;
  border-radius: 5px;
  padding: 3px;
  font-size: 45px;
  color: #fff;
  display: grid;
  place-items: center;
  position: relative;
  .btn-delete {
    position: absolute;
    color: $negative;
    right: -20px;
    top: -20px;
  }
}
</style>
