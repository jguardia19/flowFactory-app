<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="min-width: 500px">
      <q-card-section class="bg-warning text-white">
        <div class="text-h6">
          <q-icon name="mdi-pencil" size="24px" class="q-mr-sm" />
          Editar Movimiento de Caja Chica
        </div>
      </q-card-section>

      <q-card-section>
        <!-- Tipo de transacción (solo lectura) -->
        <div class="q-mb-md">
          <q-chip :color="getTypeColor(datos.type_transaction)" text-color="white"
            :icon="getTypeIcon(datos.type_transaction)" size="md">
            {{ formatType(datos.type_transaction) }}
          </q-chip>
          <div class="text-caption text-grey-6 q-mt-xs">
            El tipo de transacción no puede ser modificado
          </div>
        </div>

        <!-- Monto -->
        <q-input outlined v-model.number="datos.amount" label="Monto" type="number" prefix="$"
          :rules="[val => val > 0 || 'El monto debe ser mayor a 0']" class="q-mb-md">
          <template v-slot:prepend>
            <q-icon name="mdi-cash" color="primary" />
          </template>
        </q-input>

        <!-- Referencia -->
        <q-input outlined v-model="datos.reference" label="Referencia (Opcional)" type="text" maxlength="255">
          <template v-slot:prepend>
            <q-icon name="mdi-note-text" color="primary" />
          </template>
        </q-input>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn label="Guardar Cambios" color="warning" icon="mdi-content-save" @click="emit('save')" :loading="loading"
          :disable="!isFormValid" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  loading: Boolean,
});

const { modal, datos, loading } = toRefs(props);
const emit = defineEmits(["close", "save"]);

// Validación del formulario
const isFormValid = computed(() => {
  return datos.value.amount && datos.value.amount > 0;
});

// Formatear tipo de transacción
const formatType = (type) => {
  const types = {
    caja_efectivo: "Caja de Efectivo",
    Efectivo: "Efectivo",
    Transferencia: "Transferencia",
  };
  return types[type] || type;
};

// Color según tipo
const getTypeColor = (type) => {
  const colors = {
    caja_efectivo: "blue",
    Efectivo: "green",
    Transferencia: "purple",
  };
  return colors[type] || "grey";
};

// Icono según tipo
const getTypeIcon = (type) => {
  const icons = {
    caja_efectivo: "mdi-cash-register",
    Efectivo: "mdi-cash",
    Transferencia: "mdi-bank-transfer",
  };
  return icons[type] || "mdi-cash";
};
</script>
