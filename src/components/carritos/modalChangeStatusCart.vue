<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 400px; max-width: 90vw">
      <q-card-section class="bg-warning text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon name="mdi-alert-circle" class="q-mr-sm" />
            Cambiar Estado del Carrito
          </div>
          <q-btn flat round icon="mdi-close" @click="emit('close')" />
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section class="q-pa-lg">
        <div class="text-center q-mb-md">
          <q-avatar size="80px" color="secondary" text-color="white">
            <q-icon name="mdi-dolly" size="40px" />
          </q-avatar>

          <div class="text-h6 q-mt-md text-weight-medium">
            {{ cart.cod_cart }}
          </div>

          <div class="text-subtitle2 text-grey-7">
            Estado actual:
            <q-chip :color="cart.status === 1 ? 'positive' : 'negative'" text-color="white" size="sm" class="q-ml-xs">
              {{ cart.status === 1 ? 'Activo' : 'Inactivo' }}
            </q-chip>
          </div>
        </div>

        <q-separator class="q-my-md" />

        <div class="text-body1 text-center q-mb-lg">
          ¿Está seguro que desea
          <span class="text-weight-bold" :class="cart.status === 1 ? 'text-negative' : 'text-positive'">
            {{ cart.status === 1 ? 'desactivar' : 'activar' }}
          </span>
          este carrito?
        </div>

        <div class="bg-grey-2 q-pa-md rounded-borders">
          <div class="text-caption text-grey-7 q-mb-xs">Información del carrito:</div>
          <div class="row q-gutter-sm">
            <div class="col">
              <div class="text-caption text-grey-6">Código</div>
              <div class="text-body2 text-weight-medium">{{ cart.cod_cart }}</div>
            </div>
            <div class="col">
              <div class="text-caption text-grey-6">Creado</div>
              <div class="text-body2">{{ formatDate(cart.created_at) }}</div>
            </div>
            <div class="col">
              <div class="text-caption text-grey-6">Asignación</div>
              <div class="text-body2">{{ cart.production_line_id ? 'Asignado' : 'Sin asignar' }}</div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="q-pa-md">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" class="q-mr-sm" />
        <q-btn unelevated :label="cart.status === 1 ? 'Desactivar' : 'Activar'"
          :color="cart.status === 1 ? 'negative' : 'positive'"
          :icon="cart.status === 1 ? 'mdi-close-circle' : 'mdi-check-circle'" @click="emit('confirm')"
          :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { toRefs } from 'vue';

const props = defineProps({
  modal: Boolean,
  cart: Object,
  loading: Boolean
});

const { modal, cart, loading } = toRefs(props);
const emit = defineEmits(['close', 'confirm']);

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
</script>

<style scoped>
.rounded-borders {
  border-radius: 8px;
}
</style>
