<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 600px; max-width: 95vw">
      <q-card-section class="bg-primary text-white">
        <div class="row items-center justify-between">
          <div class="text-h6">
            <q-icon :name="getWasteIcon(wasteType?.code)" size="28px" class="q-mr-sm" />
            {{ wasteType?.name_spanish }}
          </div>
          <q-btn flat round icon="mdi-close" @click="emit('close')" />
        </div>
        <div class="text-subtitle2 q-mt-xs">
          {{ parseFloat(wasteType?.today_amount_kg) > 0 ? 'Editar cantidad' : 'Registrar nueva cantidad' }}
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section class="bg-white">
        <!-- Display del valor -->
        <div class="display-container q-mb-md">
          <div class="display-label text-white">Cantidad en Kilogramos</div>
          <div class="display-value">
            <span class="value-number">{{ displayValue || '0' }}</span>
            <span class="value-unit">Kg</span>
          </div>
        </div>

        <!-- Teclado numérico -->
        <div class="keypad-container">
          <div class="row q-col-gutter-sm">
            <!-- Números 1-9 -->
            <div class="col-4" v-for="num in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="num">
              <q-btn unelevated color="grey-3" text-color="grey-9" :label="num.toString()" class="keypad-btn"
                @click="addNumber(num)" />
            </div>

            <!-- Fila inferior: punto, 0, borrar -->
            <div class="col-4">
              <q-btn unelevated color="grey-3" text-color="grey-9" label="." class="keypad-btn" @click="addDecimal"
                :disable="displayValue.includes('.')" />
            </div>
            <div class="col-4">
              <q-btn unelevated color="grey-3" text-color="grey-9" label="0" class="keypad-btn" @click="addNumber(0)" />
            </div>
            <div class="col-4">
              <q-btn unelevated color="warning" text-color="white" icon="mdi-backspace" class="keypad-btn"
                @click="deleteLast" />
            </div>
          </div>

          <!-- Botón de limpiar -->
          <q-btn unelevated color="negative" text-color="white" label="Limpiar" icon="mdi-close-circle"
            class="full-width q-mt-sm" style="height: 50px" @click="clearValue" />
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="grey-7" @click="emit('close')" />
        <q-btn unelevated :label="parseFloat(wasteType?.today_amount_kg) > 0 ? 'Actualizar' : 'Guardar'"
          :color="parseFloat(wasteType?.today_amount_kg) > 0 ? 'warning' : 'primary'"
          :icon="parseFloat(wasteType?.today_amount_kg) > 0 ? 'mdi-pencil' : 'mdi-content-save'" @click="save"
          :loading="loading" :disable="!isValid" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, watch, computed } from "vue";

const props = defineProps({
  modal: Boolean,
  wasteType: Object,
  loading: Boolean,
});

const { modal, wasteType, loading } = toRefs(props);
const emit = defineEmits(["close", "save"]);

const displayValue = ref("0");

// Watch para cargar el valor actual cuando se abre el modal en modo edición
watch(modal, (newVal) => {
  if (newVal && wasteType.value) {
    const currentAmount = parseFloat(wasteType.value.today_amount_kg);
    if (currentAmount > 0) {
      displayValue.value = currentAmount.toString();
    } else {
      displayValue.value = "0";
    }
  }
});

// Agregar número
const addNumber = (num) => {
  if (displayValue.value === "0") {
    displayValue.value = num.toString();
  } else {
    // Validar que no tenga más de 2 decimales
    if (displayValue.value.includes(".")) {
      const parts = displayValue.value.split(".");
      if (parts[1].length >= 2) return;
    }
    displayValue.value += num.toString();
  }
};

// Agregar punto decimal
const addDecimal = () => {
  if (!displayValue.value.includes(".")) {
    if (displayValue.value === "0" || displayValue.value === "") {
      displayValue.value = "0.";
    } else {
      displayValue.value += ".";
    }
  }
};

// Borrar último dígito
const deleteLast = () => {
  if (displayValue.value.length > 1) {
    displayValue.value = displayValue.value.slice(0, -1);
  } else {
    displayValue.value = "0";
  }
};

// Limpiar todo
const clearValue = () => {
  displayValue.value = "0";
};

// Validar que el valor sea válido
const isValid = computed(() => {
  const value = parseFloat(displayValue.value);
  return value > 0 && !isNaN(value);
});

// Guardar
const save = () => {
  if (!isValid.value) return;

  const data = {
    waste_type_id: wasteType.value.id,
    amount_kg: parseFloat(displayValue.value),
  };

  emit("save", data);
};

// Obtener icono según el código
const getWasteIcon = (code) => {
  const icons = {
    setup_waste: "mdi-cog-sync",
    process_waste: "mdi-factory",
    scrap_waste: "mdi-delete-empty",
  };
  return icons[code] || "mdi-delete-variant";
};
</script>

<style lang="scss" scoped>
.display-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 24px;
  text-align: center;

  .display-label {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 8px;
    font-weight: 500;
  }

  .display-value {
    .value-number {
      font-size: 48px;
      font-weight: 700;
      color: white;
      font-family: "Roboto Mono", monospace;
      letter-spacing: 2px;
    }

    .value-unit {
      font-size: 24px;
      color: rgba(255, 255, 255, 0.9);
      margin-left: 8px;
      font-weight: 500;
    }
  }
}

.keypad-container {
  .keypad-btn {
    width: 100%;
    height: 60px;
    font-size: 24px;
    font-weight: 600;
    border-radius: 8px;
    transition: all 0.2s ease;

    &:active {
      transform: scale(0.95);
    }
  }
}
</style>
