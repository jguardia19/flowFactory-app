<template>
  <q-dialog v-model="modal">
    <q-card style="width: 600px; max-width: 90vw">
      <q-card-section class="bg-primary text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-cash-plus" class="q-mr-sm" />
          AGREGAR DINERO A CAJA CHICA
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row">
          <div class="col-12">
            <div class="q-gutter-sm q-mb-md">
              <p style="font-size: 18px" class="text-primary q-mb-sm">
                <q-icon name="mdi-cash-register" class="q-mr-sm" />
                Selecciona el origen del dinero:
              </p>

              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="efectivo"
                v-model="datos.type_transaction" label="Efectivo" color="primary" />

              <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="caja_efectivo"
                v-model="datos.type_transaction" label="Caja de efectivo" color="primary" />

            </div>

            <!-- Mostrar balance disponible cuando selecciona caja de efectivo -->
            <div v-if="datos.type_transaction === 'caja_efectivo'" class="q-mb-md">
              <q-banner class="bg-blue-1 text-blue-8" rounded>
                <template v-slot:avatar>
                  <q-icon name="mdi-information" color="blue" />
                </template>
                <div class="text-body1">
                  <strong>Balance disponible en caja de efectivo:</strong>
                </div>
                <div class="text-h6 text-weight-bold q-mt-xs">
                  ${{ formatMoney(balance_efectivo) }}
                </div>
                <div class="text-caption q-mt-xs" v-if="datos.amount && datos.amount > balance_efectivo">
                  <q-icon name="mdi-alert" color="negative" size="16px" class="q-mr-xs" />
                  El monto excede el balance disponible
                </div>
              </q-banner>
            </div>

            <q-input outlined class="q-mb-md" label="Monto" type="number" prefix="$" v-model="datos.amount"
              :rules="validationRules">
              <template v-slot:label>
                <q-icon name="mdi-cash" color="primary" size="24px" />
                Monto:
              </template>
            </q-input>


            <q-input outlined class="q-mb-md" label="Referencia (Opcional)" type="text" v-model="datos.reference">
              <template v-slot:label>
                <q-icon name="mdi-pencil" color="primary" size="24px" />
                Referencia:
              </template>
            </q-input>

          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn label="Agregar a Caja Chica" color="primary" icon="mdi-cash-plus" @click="emit('save')"
          :loading="loading" :disable="!isFormValid" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed, onMounted } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  cuentas: Array,
  loading: Boolean,
  balance_efectivo: Number,
});

const { datos, modal, cuentas, loading, balance_efectivo } = toRefs(props);
const emit = defineEmits(["close", "save"]);

// Filtrar solo cuentas activas
const cuentasActivas = computed(() => {
  return cuentas.value?.filter(cuenta => cuenta.status === 1) || [];
});

// Validación del formulario
const isFormValid = computed(() => {
  const hasAmount = datos.value.amount && datos.value.amount > 0;
  const hasPaymentType = datos.value.type_transaction;

  // Validar que no exceda el balance si es caja de efectivo
  const validBalance = datos.value.type_transaction !== 'caja_efectivo' ||
    (datos.value.amount <= balance_efectivo.value);

  return hasAmount && hasPaymentType && validBalance;
});

onMounted(() => {

});

// Reglas de validación para el campo amount
const validationRules = computed(() => {
  const rules = [val => val > 0 || 'El monto debe ser mayor a 0'];

  if (datos.value.type_transaction === 'caja_efectivo') {
    rules.push(val => val <= balance_efectivo.value ||
      `El monto no puede exceder $${formatMoney(balance_efectivo.value)}`);
  }

  return rules;
});

// Función para formatear dinero
const formatMoney = (amount) => {
  if (!amount && amount !== 0) return '0.00';
  return parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};
</script>

<style lang="scss" scoped>
.q-radio {
  margin-bottom: 8px;
}

.q-card-section {
  .q-field {
    .q-field__label {
      font-weight: 500;
    }
  }
}
</style>
