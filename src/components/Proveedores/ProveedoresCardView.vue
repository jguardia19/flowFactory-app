<template>
  <div class="row q-col-gutter-md">
    <div
      v-for="(proveedor, index) in proveedores"
      :key="index"
      class="col-12 col-md-6 col-lg-3"
    >
      <proveedor-card
        :proveedor="proveedor"
        :discharge-types="tiposDescarga"
        @edit="$emit('edit', proveedor)"
      />
    </div>
    <div
      v-if="!proveedores || proveedores.length === 0"
      class="col-12 text-center q-pa-xl"
    >
      <q-icon name="mdi-alert-circle-outline" color="grey-7" size="48px" />
      <p class="text-h6 text-grey-7">No se encontraron proveedores</p>
      <q-btn
        color="primary"
        label="Crear Nuevo Proveedor"
        @click="$emit('create')"
      />
    </div>
  </div>
</template>

<script setup>
import ProveedorCard from "src/components/Proveedores/ProveedorCard.vue";

defineProps({
  proveedores: {
    type: Array,
    default: () => [],
  },
  tiposDescarga: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["edit", "create"]);
</script>
