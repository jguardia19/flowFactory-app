<template>
  <q-dialog v-model="modal" persistent>
    <q-card style="width: 650px; max-width: 90vw" class="modal-card">
      <q-card-section class="bg-secondary text-white">
        <div class="row items-center no-wrap">
          <div class="col">
            <div class="text-h6">
              <q-icon
                name="mdi-clipboard-text-outline"
                size="24px"
                class="q-mr-sm"
              />
              Crear Pedido para: {{ cliente }}
            </div>
          </div>
          <div class="col-auto">
            <q-btn flat round icon="mdi-close" @click="emit('close')" size="md">
              <q-tooltip>Cerrar</q-tooltip>
            </q-btn>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black q-pa-md"
      >
        <div class="row q-col-gutter-md">
          <div class="col-12">
            <!-- Tipo de transporte -->
            <div class="transport-section q-mb-md">
              <div class="text-subtitle1 q-mb-sm">
                <q-icon
                  name="mdi-truck"
                  color="secondary"
                  size="24px"
                  class="q-mr-xs"
                />
                Selecciona tipo de transporte:
              </div>
              <div class="q-gutter-md transport-options">
                <q-radio
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  val="Torton"
                  label="Torton"
                  v-model="datos.truck"
                  color="secondary"
                  class="transport-radio"
                />
                <q-radio
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  val="Trailer"
                  label="Trailer"
                  v-model="datos.truck"
                  color="secondary"
                  class="transport-radio"
                />
                <q-radio
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  val="Otro"
                  label="Otro"
                  v-model="datos.truck"
                  color="secondary"
                  class="transport-radio"
                />
              </div>
            </div>

            <!-- Servicio de transporte -->
            <q-select
              class="q-mb-lg"
              outlined
              :options="serviceTransporter"
              option-value="id"
              option-label="name"
              emit-value
              map-options
              v-model="datos.service_id"
              label="Selecciona Servicio de transporte"
              color="secondary"
              use-input
              hide-selected
              fill-input
              input-debounce="0"
            >
              <template v-slot:prepend>
                <q-icon
                  name="mdi-truck-delivery"
                  color="secondary"
                  size="24px"
                />
              </template>
              <template v-slot:no-option>
                <q-item>
                  <q-item-section class="text-grey">
                    No hay servicios disponibles
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <!-- Dirección del cliente -->
            <div class="address-section q-mb-md">
              <div class="text-subtitle1 q-mb-sm">
                <q-icon
                  name="mdi-map-marker"
                  color="secondary"
                  size="24px"
                  class="q-mr-xs"
                />
                Selecciona Dirección del Cliente:
              </div>
              <div class="container-direcciones">
                <q-chip
                  outline
                  clickable
                  color="secondary"
                  class="item-dir q-pa-sm"
                  icon="mdi-map-marker-account"
                  v-for="(item, index) of addresClient"
                  :key="index"
                  :icon-right="item.status === true ? 'mdi-check-circle' : ''"
                  :class="{ active: item.status }"
                  @click="emit('select', item.id, index)"
                >
                  <div class="address-content">
                    <div class="address-main">
                      {{ item.state }} - {{ item.city }}
                    </div>
                    <div class="address-details">
                      CP: {{ item.codigo_postal }} - {{ item.address }}
                    </div>
                  </div>
                </q-chip>
              </div>
            </div>

            <!-- Prioridad -->
            <div class="priority-section q-mt-lg">
              <div class="text-subtitle1 q-mb-sm">
                <q-icon
                  name="mdi-flag"
                  color="secondary"
                  size="24px"
                  class="q-mr-xs"
                />
                Prioridad:
              </div>
              <div class="q-gutter-md">
                <q-radio
                  v-model="datos.priority"
                  :val="1"
                  label="SI"
                  color="secondary"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                />
                <q-radio
                  v-model="datos.priority"
                  :val="0"
                  label="NO"
                  color="secondary"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                />
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white q-pa-md">
        <q-btn
          flat
          label="Cancelar"
          color="negative"
          @click="emit('close')"
          icon="mdi-close"
          class="q-px-md"
        />
        <q-btn
          unelevated
          label="CREAR"
          color="secondary"
          @click="emit('save')"
          v-if="accion === 'add'"
          icon="mdi-check"
          class="q-px-md"
        />
        <q-btn
          unelevated
          label="EDITAR"
          color="warning"
          @click="emit('updated')"
          v-else
          icon="mdi-pencil"
          class="q-px-md"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  cliente: String,
  accion: String,
  datos: Object,
  serviceTransporter: Array,
  addresClient: Array,
});

const { datos, modal, cliente, action, serviceTransporter, addresClient } =
  toRefs(props);
const emit = defineEmits(["close", "save", "updated", "select"]);
</script>

<style lang="scss">
.modal-card {
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  .q-card__section {
    padding: 16px 20px;
  }
}

.container-direcciones {
  width: 100%;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;

  .item-dir {
    width: auto;
    height: auto;
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 8px;
    font-size: 14px;

    &:hover {
      background-color: $secondary !important;
      color: #fff !important;
      transform: translateY(-2px);
    }

    .address-content {
      display: flex;
      flex-direction: column;

      .address-main {
        font-weight: 500;
      }

      .address-details {
        font-size: 12px;
        opacity: 0.9;
      }
    }
  }

  .active {
    background-color: $secondary !important;
    color: #fff !important;
    transform: translateY(-2px);
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
  }
}

.transport-options {
  display: flex;
  flex-wrap: wrap;

  .transport-radio {
    padding: 8px 12px;
    border-radius: 8px;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: rgba(0, 0, 0, 0.05);
    }
  }
}

.priority-section,
.transport-section,
.address-section {
  background-color: rgba(0, 0, 0, 0.02);
  border-radius: 8px;
  padding: 16px;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

// Estilos para el modo oscuro
body.body--dark {
  .modal-card {
    .q-card__section.bg-white {
      background-color: #1d1d1d !important;
      color: #e0e0e0 !important;
    }

    .q-card__actions.bg-white {
      background-color: #1d1d1d !important;
    }
  }

  .priority-section,
  .transport-section,
  .address-section {
    background-color: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.1);
  }

  .transport-radio {
    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }

  .item-dir {
    &:not(.active) {
      background-color: #2d2d2d !important;
      color: #e0e0e0 !important;
    }
  }
}
</style>
