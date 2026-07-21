<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-primary text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon name="mdi-pencil" class="q-mr-sm" />
            Editar {{ datos.name }}
          </div>
          <q-btn flat round dense icon="mdi-close" @click="emit('close')" />
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section class="q-pa-lg">
        <div class="row q-gutter-md">

          <div class="col-12">
            <div class="status-section">
              <div class="text-subtitle2 q-mb-md">Estado del Anden</div>
              <div class="row items-center q-gutter-md">
                <q-chip :color="datos.status === 0 ? 'red-3' : 'green-3'"
                  :text-color="datos.status === 0 ? 'red-10' : 'green-10'"
                  :icon="datos.status === 0 ? 'mdi-close-circle' : 'mdi-check-circle'">
                  {{ datos.status === 0 ? 'Inactivo' : 'Activo' }}
                </q-chip>

                <q-toggle v-model="statusToggle" checked-icon="check" color="green" unchecked-icon="clear"
                  :label="statusToggle ? 'Activo' : 'Inactivo'" />
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white q-pa-md">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="Guardar Cambios" color="primary" @click="saveChanges" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, watch, computed } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
});


const statusToggle = computed({
  get: () => datos.value.status === 1,
  set: (val) => {
    datos.value.status = val ? 1 : 0;
  },
});

const { modal, datos } = toRefs(props);
const emit = defineEmits(["close", "save"]);

const loading = ref(false);

const saveChanges = () => {

  emit('save', { status: datos.value.status, id: datos.value?.id, name: datos.value.name });
};


</script>

<style lang="scss" scoped>
.status-section {
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}
</style>
