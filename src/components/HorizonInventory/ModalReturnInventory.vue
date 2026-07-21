<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="min-width: 400px">
      <q-card-section class="bg-primary text-white">
        <div class="text-h6">Retornar al Inventario</div>
      </q-card-section>

      <q-card-section>
        <div class="q-mb-md">
          <strong>Producto:</strong> {{ selectedItem?.product_name }}<br>
          <strong>Empaque:</strong> {{ selectedItem?.packaging_name }}<br>
          <strong>Cantidad en Horizon:</strong> {{ selectedItem?.quantity }}
        </div>

        <q-input outlined type="number" v-model="returnQuantity" label="Cantidad a retornar" min="1"
          :max="selectedItem?.quantity || 0" :error="returnQuantity > (selectedItem?.quantity || 0)"
          :error-message="returnQuantity > (selectedItem?.quantity || 0) ? 'Excede la cantidad disponible' : ''">
          <template v-slot:prepend>
            <q-icon name="mdi-counter" color="secondary" />
          </template>
          <template v-slot:hint>
            Máximo: {{ selectedItem?.quantity }}
          </template>
        </q-input>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn label="Retornar" color="primary" icon="mdi-undo-variant" @click="confirmReturn"
          :disable="!returnQuantity || returnQuantity <= 0 || returnQuantity > (selectedItem?.quantity || 0)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, watch } from "vue";

const props = defineProps({
  modal: Boolean,
  selectedItem: Object,
});

const { modal, selectedItem } = toRefs(props);
const emit = defineEmits(["close", "return"]);

const returnQuantity = ref(null);

// Limpiar cantidad cuando se cierra el modal
watch(modal, (newValue) => {
  if (!newValue) {
    returnQuantity.value = null;
  }
});

const confirmReturn = () => {
  if (!returnQuantity.value || returnQuantity.value <= 0) return;

  emit('return', {
    item: selectedItem.value,
    quantity: parseInt(returnQuantity.value)
  });
};
</script>

<style></style>
