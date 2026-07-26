<template>
  <div class="item-line-production">
    <div class="line-production-icon">
      <img src="../../../public/production_line_icon.svg" alt="" />
    </div>
    <div class="line-production-content">
      <q-chip class="status" :color="datos.status === 0 ? 'red-3' : 'green-3'"
        :text-color="datos.status === 0 ? 'red-10' : 'green-10'">
        <span v-if="datos.status === 0"> Inactive</span>
        <span v-else>Active</span>
      </q-chip>
      <p class="title-line">{{ datos.name }}</p>
      <p class="text-desc">
        {{ datos.description }}
      </p>
      <div class="container-actions">
        <q-btn flat round icon="mdi-eye" color="primary" @click="viewHistory(datos)">
          <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
            Ver Historial
          </q-tooltip>
        </q-btn>
        <q-btn flat round icon="mdi-pencil" color="warning" @click="viewDetail(datos)">
          <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
            Editar Información
          </q-tooltip>
        </q-btn>
      </div>

    </div>
  </div>
</template>

<script setup>
import { toRefs } from "vue";

const props = defineProps({
  datos: Object,
});
const emit = defineEmits(["viewDetail", "viewHistory"]);

const { datos } = toRefs(props);
const viewDetail = (lineData) => {
  emit("viewDetail", lineData);
};

const viewHistory = (lineData) => {
  emit("viewHistory", lineData);
};
</script>

<style></style>
