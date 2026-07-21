<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 700px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white flex justify-between">
        <div class="text-h6">
          <q-icon name="mdi-file-move" class="q-mr-sm" />
          MOVER PEDIDO DE ANDEN
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')"></q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
        <div class="row q-mb-md">
          <div class="col-12 text-center">
            <p style="font-size: 18px">
              <strong>Pedido:</strong> {{ numOrder }}
            </p>
            <p class="text-body2 text-grey-7">
              Selecciona el nuevo andén para mover este pedido
            </p>
          </div>
        </div>

        <div class="text-subtitle2 q-mb-sm">Andenes disponibles:</div>

        <div class="container-andenes">
          <div class="anden-item" v-for="anden of andenesDisponibles" :key="anden.id" :class="{
            'anden-ocupado': anden.truck,
            'anden-selected': andenSeleccionado?.id === anden.id
          }" @click="seleccionarAnden(anden)">
            <div class="anden-content">
              <img src="../../../public/icon_anden_carga.png" alt="Andén" width="60px" />
              <p class="anden-name">{{ anden.name }}</p>
              <q-chip :color="anden.truck ? 'negative' : 'positive'" text-color="white" size="sm" class="q-mt-sm">
                {{ anden.truck ? 'Ocupado' : 'Disponible' }}
              </q-chip>
            </div>
            <q-tooltip class="bg-secondary">
              {{ anden.truck ? "Andén ocupado" : "Click para seleccionar este andén" }}
            </q-tooltip>
          </div>
        </div>

        <div v-if="andenesDisponibles.length === 0" class="text-center q-pa-lg">
          <q-icon name="mdi-alert" size="48px" color="orange" />
          <div class="text-h6 q-mt-sm">No hay andenes disponibles</div>
          <div class="text-body2 text-grey-7">
            Todos los andenes están ocupados
          </div>
        </div>

        <div v-if="andenSeleccionado" class="selected-anden q-mt-md q-pa-md bg-blue-1 rounded-borders">
          <div class="text-subtitle2 text-primary">
            <q-icon name="mdi-check-circle" class="q-mr-sm" />
            Andén seleccionado: <strong>{{ andenSeleccionado.name }}</strong>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white">
        <q-btn flat label="Cancelar" color="negative" @click="emit('close')" />
        <q-btn label="MOVER" color="secondary" icon="mdi-file-move" :disabled="!andenSeleccionado"
          @click="confirmarMovimiento" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed, watch } from "vue";

const props = defineProps({
  modal: Boolean,
  numOrder: String,
  andenes: Array,
  andenActualId: Number
});

const { modal, numOrder, andenes, andenActualId } = toRefs(props);
const emit = defineEmits(["close", "mover"]);

// Variables reactivas
const andenSeleccionado = ref(null);

// Computed - Filtrar andenes disponibles (excluir el actual)
const andenesDisponibles = computed(() => {
  if (!andenes.value) return [];
  return andenes.value.filter(anden => anden.id !== andenActualId.value);
});

// Métodos
const seleccionarAnden = (anden) => {
  if (anden.truck) return; // No permitir seleccionar andenes ocupados
  andenSeleccionado.value = anden;
};

const confirmarMovimiento = () => {
  if (!andenSeleccionado.value) return;

  emit('mover', {
    andenId: andenSeleccionado.value.id,
    andenName: andenSeleccionado.value.name
  });
};

// Limpiar selección cuando se cierra el modal
watch(modal, (newVal) => {
  if (!newVal) {
    andenSeleccionado.value = null;
  }
});
</script>

<style lang="scss" scoped>
.container-andenes {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  gap: 15px;
  max-height: 300px;
  overflow-y: auto;
  padding: 10px 0;

  .anden-item {
    width: 140px;
    height: 160px;
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid #e0e0e0;
    position: relative;

    &:hover:not(.anden-ocupado) {
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
      border-color: #9c27b0;
    }

    &.anden-ocupado {
      opacity: 0.6;
      cursor: not-allowed;
      border-color: #f44336;
      background-color: #fafafa;
    }

    &.anden-selected {
      border-color: #9c27b0;
      background-color: #f3e5f5;
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(156, 39, 176, 0.3);
    }

    .anden-content {
      padding: 15px;
      text-align: center;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .anden-name {
        font-size: 14px;
        font-weight: 600;
        margin: 10px 0 0;
        color: #333;
      }
    }
  }
}

.selected-anden {
  border: 1px solid #2196f3;
}

// Responsive
@media (max-width: 600px) {
  .container-andenes {
    .anden-item {
      width: calc(50% - 8px);
      height: 140px;
    }
  }
}
</style>
