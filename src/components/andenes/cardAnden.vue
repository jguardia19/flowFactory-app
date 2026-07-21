<template>
  <div class="item-andenes">
    <div class="anden-icon">
      <img src="../../../public/icon_anden_carga.png" alt="" />
    </div>
    <div class="anden-content">
      <q-chip class="status" :color="datos.status === 0 ? 'red-3' : 'green-3'"
        :text-color="datos.status === 0 ? 'red-10' : 'green-10'">
        <span v-if="datos.status === 0"> Inactivo</span>
        <span v-else>Activo</span>
      </q-chip>
      <p class="title-line">{{ datos.name }}</p>
      <p class="text-desc">
        {{ datos.description }}
      </p>

      <div class="btn-actions">
        <q-btn flat round color="warning" icon="mdi-pencil" size="md" @click="editAnden">
          <q-tooltip class="bg-warning text-black shadow-4" :offset="[10, 10]">
            Editar Anden
          </q-tooltip>
        </q-btn>

        <q-btn flat round color="secondary" icon="mdi-eye" size="md" @click="viewInformation">
          <q-tooltip class="bg-secondary text-white shadow-4" :offset="[10, 10]">
            Ver Información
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

const { datos } = toRefs(props);

const editAnden = () => {
  emit("edit", datos.value);
};

const viewInformation = () => {
  emit("viewInfo", datos.value);
};

const emit = defineEmits(["edit", "viewInfo"]);
</script>

<style></style>
