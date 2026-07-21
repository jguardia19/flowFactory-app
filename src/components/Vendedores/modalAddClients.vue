<template>
  <q-dialog v-model="modal">
    <q-card style="width: 800px; max-width: 90vw" class="modern-modal">
      <q-card-section class="bg-primary text-white header-section">
        <div class="text-h6 flex items-center">
          <q-icon
            name="mdi-account-multiple-plus"
            size="24px"
            class="q-mr-sm"
          />
          Agregar Clientes a: {{ vendedor }}
        </div>
        <q-btn
          flat
          round
          icon="mdi-close"
          @click="emit('close')"
          class="close-btn"
        >
          <q-tooltip>Cerrar</q-tooltip>
        </q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section
        style="max-height: 70vh"
        class="scroll bg-white text-black content-section"
      >
        <div class="row">
          <div class="col-12">
            <div class="section-title">
              <q-icon
                name="mdi-format-list-bulleted"
                size="22px"
                class="q-mr-sm text-primary"
              />
              <span>Lista de Clientes</span>
              <q-badge color="primary" class="q-ml-sm">{{
                clients.length
              }}</q-badge>
            </div>

            <div class="clients-container">
              <div
                class="client-card"
                v-for="(item, index) of clients"
                :key="item.client_id"
                :class="{ assigned: item.seller_id }"
              >
                <div class="client-info">
                  <q-avatar
                    size="40px"
                    color="secondary"
                    text-color="white"
                    font-size="16px"
                    class="client-avatar"
                  >
                    {{ item.client_name[0].toUpperCase() }}
                  </q-avatar>

                  <div class="client-details">
                    <div class="client-name">{{ item.client_name }}</div>
                    <div class="client-status">
                      <q-badge
                        :color="item.seller_id ? 'purple' : 'grey'"
                        :label="
                          item.seller_id
                            ? `Asignado a ${item.seller_name} ${item.seller_lastname}`
                            : 'Sin asignar'
                        "
                        class="status-badge"
                      />
                    </div>
                  </div>
                </div>

                <div class="client-actions">
                  <q-btn
                    :color="item.seller_id ? 'negative' : 'positive'"
                    :icon-right="item.seller_id ? 'mdi-close' : 'mdi-plus'"
                    :label="item.seller_id ? 'Remover' : 'Asignar'"
                    :disable="item.loading || (!item.seller_id && item.loading)"
                    @click="
                      item.seller_id
                        ? emit('remove', item.id)
                        : emit('save', item.client_id, index)
                    "
                    class="action-btn"
                    rounded
                    dense
                  >
                    <span v-if="item.loading" class="loading-text">
                      Espere
                      <q-spinner-dots color="white" size="1em" />
                    </span>
                  </q-btn>
                </div>
              </div>
            </div>

            <!-- Estado vacío -->
            <div v-if="clients.length === 0" class="empty-state">
              <q-icon name="mdi-account-off" size="48px" color="grey-5" />
              <div class="text-h6 text-grey-8 q-mt-sm">
                No hay clientes disponibles
              </div>
              <div class="text-body2 text-grey-7">
                No se encontraron clientes para asignar
              </div>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white footer-section">
        <q-btn flat label="Cerrar" color="grey-7" @click="emit('close')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  datos: Object,
  clients: Array,
  vendedor: String,
});

const { datos, modal, clients, vendedor } = toRefs(props);

const emit = defineEmits(["close", "save", "remove"]);
</script>

<style lang="scss">
// Variables
$border-radius: 12px;
$card-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
$transition-speed: 0.25s;

.modern-modal {
  border-radius: $border-radius;
  overflow: hidden;
  box-shadow: $card-shadow;

  .header-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;

    .text-h6 {
      font-weight: 500;
      letter-spacing: 0.3px;
    }

    .close-btn {
      margin-right: -8px;
      opacity: 0.8;
      transition: opacity $transition-speed;

      &:hover {
        opacity: 1;
        background-color: rgba(255, 255, 255, 0.2);
      }
    }
  }

  .content-section {
    padding: 20px;

    .section-title {
      display: flex;
      align-items: center;
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 16px;
      color: $primary;
    }

    .clients-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .client-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-radius: 8px;
      border: 1px solid rgba(0, 0, 0, 0.08);
      background-color: #fff;
      transition: all $transition-speed;

      &:hover {
        border-color: $secondary;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transform: translateY(-2px);
      }

      &.assigned {
        background-color: rgba(156, 39, 176, 0.05);
        border-color: rgba(156, 39, 176, 0.2);
      }

      .client-info {
        display: flex;
        align-items: center;
        gap: 12px;

        .client-avatar {
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        .client-details {
          display: flex;
          flex-direction: column;

          .client-name {
            font-size: 16px;
            font-weight: 500;
            color: $dark;
            margin-bottom: 4px;
          }

          .status-badge {
            font-size: 11px;
            padding: 2px 8px;
            border-radius: 12px;
          }
        }
      }

      .client-actions {
        .action-btn {
          min-width: 100px;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 12px;

          .loading-text {
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }
      }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px 0;
      color: $grey-7;
      text-align: center;
    }
  }

  .footer-section {
    padding: 12px 20px;
  }
}

// Estilos para modo oscuro
body.body--dark {
  .modern-modal {
    .content-section {
      background-color: #1e1e1e;

      .client-card {
        background-color: #2d2d2d;
        border-color: rgba(255, 255, 255, 0.1);

        &:hover {
          border-color: $secondary;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        &.assigned {
          background-color: rgba(156, 39, 176, 0.15);
          border-color: rgba(156, 39, 176, 0.3);
        }

        .client-details {
          .client-name {
            color: $grey-3;
          }
        }
      }
    }

    .footer-section {
      background-color: #1e1e1e;
    }
  }
}
</style>
