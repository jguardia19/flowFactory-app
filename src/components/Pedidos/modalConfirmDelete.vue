s<template>
  <q-dialog v-model="modal">
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section class="bg-negative text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-alert" class="q-mr-sm" />
          CONFIRMAR ELIMINACIÓN
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12 text-center q-mb-md">
            <q-icon name="mdi-delete-alert" size="64px" color="negative" />
          </div>
          <div class="col-12 text-center">
            <p style="font-size: 18px" class="q-mb-md">
              ¿Está seguro de que desea <strong class="text-negative">eliminar</strong> este pedido?
            </p>
            <div class="pedido-info bg-grey-1 q-pa-md rounded-borders">
              <div class="text-h6 text-primary text-weight-bold q-mb-sm">
                {{ pedido.num_order }}
              </div>
              <div class="text-body2 text-grey-8 q-mb-xs">
                <q-icon name="mdi-account" size="16px" class="q-mr-xs" />
                Cliente: {{ pedido.nameClient }}
              </div>
              <div class="text-body2 text-grey-8 q-mb-xs">
                <q-icon name="mdi-package-variant" size="16px" class="q-mr-xs" />
                Productos: {{ pedido.total_products }}
              </div>
              <div class="text-body2 text-grey-8">
                <q-icon name="mdi-calendar" size="16px" class="q-mr-xs" />
                Creado: {{ formatDate(pedido.created_at) }}
              </div>
            </div>
            <p class="text-caption text-negative q-mt-md q-mb-none">
              <q-icon name="mdi-alert-circle" size="16px" class="q-mr-xs" />
              Esta acción no se puede deshacer
            </p>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn label="Eliminar Pedido" color="negative" icon="mdi-delete" @click="emit('confirm')" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";
import { date } from "quasar";

const props = defineProps({
  modal: Boolean,
  pedido: Object,
  loading: Boolean,
});

const { modal, pedido, loading } = toRefs(props);
const emit = defineEmits(["close", "confirm"]);

// Función para formatear fecha
const formatDate = (dateString) => {
  if (!dateString) return 'Sin fecha';
  return date.formatDate(dateString, 'DD/MM/YYYY HH:mm');
};
</script>

<style lang="scss" scoped>
.pedido-info {
  border: 1px solid #e0e0e0;

  .text-h6 {
    margin-bottom: 8px;
  }
}

.rounded-borders {
  border-radius: 8px;
}
</style>
