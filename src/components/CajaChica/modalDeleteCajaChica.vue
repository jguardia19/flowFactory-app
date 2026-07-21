<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="min-width: 400px">
      <q-card-section class="bg-negative text-white">
        <div class="text-h6">
          <q-icon name="mdi-alert" size="24px" class="q-mr-sm" />
          Confirmar Eliminación
        </div>
      </q-card-section>

      <q-card-section>
        <div class="text-body1 q-mb-md">
          ¿Está seguro que desea eliminar este movimiento de caja chica?
        </div>

        <q-banner class="bg-grey-2" rounded>
          <div class="row q-col-gutter-sm">
            <div class="col-12">
              <strong>ID:</strong> #{{ datos.id }}
            </div>
            <div class="col-12">
              <strong>Tipo:</strong>
              <q-chip :color="getTypeColor(datos.type_transaction)" text-color="white" size="sm" class="q-ml-sm">
                {{ formatType(datos.type_transaction) }}
              </q-chip>
            </div>
            <div class="col-12">
              <strong>Monto:</strong>
              <span class="text-positive text-weight-bold">
                ${{ formatMoney(datos.amount) }}
              </span>
            </div>
            <div class="col-12" v-if="datos.reference">
              <strong>Referencia:</strong> {{ datos.reference }}
            </div>
          </div>
        </q-banner>

        <div class="text-caption text-negative q-mt-md">
          <q-icon name="mdi-alert-circle" size="16px" class="q-mr-xs" />
          Esta acción no se puede deshacer
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn label="Eliminar" color="negative" icon="mdi-delete" @click="emit('confirm')" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  loading: Boolean,
});

const { modal, datos, loading } = toRefs(props);
const emit = defineEmits(["close", "confirm"]);

// Formatear dinero
const formatMoney = (amount) => {
  if (!amount && amount !== 0) return "0.00";
  return parseFloat(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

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
</script>
