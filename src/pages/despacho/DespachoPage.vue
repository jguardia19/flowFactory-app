<template>
  <q-page class="despacho-page">
    <div class="header-container">
      <div class="header-content">
        <div class="title-section">
          <h3 class="page-title">
            <q-icon name="mdi-truck-delivery" size="36px" class="q-mr-sm" />
            Despacho
          </h3>
          <p class="page-subtitle">Gestión de pedidos para despacho</p>
        </div>
        <div class="actions-section">
          <q-btn color="secondary" icon="mdi-refresh" round flat size="md" @click="despacho.getAllOrders()">
            <q-tooltip>Actualizar pedidos</q-tooltip>
          </q-btn>
          <q-btn-dropdown color="primary" label="Filtrar" icon="mdi-filter" class="q-ml-sm">
            <q-list>
              <q-item clickable v-close-popup @click="filterStatus = 'all'">
                <q-item-section>
                  <q-item-label>Todos los pedidos</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="filterStatus = 'editing'">
                <q-item-section>
                  <q-item-label>En edición</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="filterStatus = 'ready'">
                <q-item-section>
                  <q-item-label>Listos para despacho</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>
      </div>
    </div>
    <div class="pedidos-container">
      <div v-if="pedidos.length === 0" class="empty-state">
        <q-icon name="mdi-truck-delivery-outline" size="64px" color="grey-5" />
        <p class="empty-text">No hay pedidos disponibles para despacho</p>
        <q-btn color="primary" label="Actualizar" icon="mdi-refresh" @click="despacho.getAllOrders()" />
      </div>

      <div v-else class="pedidos-grid">
        <div v-for="(item, index) of pedidos" :key="index" class="pedido-card"
          :class="{ 'editing': item.editing === 1 }" @click="verPedido(item)">
          <q-chip v-if="item.status_order === 6" color="negative" text-color="white" class="editing-chip"
            icon="mdi-pencil">
            En edición
          </q-chip>

          <div class="pedido-header">
            <div class="anden-name">{{ item.name }}</div>
            <q-badge color="secondary" class="order-number">
              #{{ item.order_number || "N/A" }}
            </q-badge>
          </div>

          <div class="pedido-content">
            <div class="client-info">
              <div class="info-row">
                <q-icon name="mdi-account" size="20px" />
                <span class="info-text">{{ item.nameClient }}</span>
              </div>
              <div class="info-row">
                <q-icon name="mdi-map-marker" size="20px" />
                <span class="info-text">{{ item.state }} - {{ item.city }}</span>
              </div>
              <div class="info-row address">
                <q-icon name="mdi-home" size="20px" />
                <span class="info-text">{{ item.address }}</span>
              </div>
              <div class="info-row">
                <q-icon name="mdi-truck" size="20px" />
                <span class="info-text">{{ item.truck }}</span>
              </div>
            </div>

            <q-chip v-if="item.editing === 1" color="negative" text-color="white" class="chip-editing"
              icon="mdi-pencil">
              Esta orden esta en edición
            </q-chip>

            <div class="truck-image">
              <img v-if="item.truck === 'Trailer'" :src="trailerImage" alt="Trailer" />
              <img v-else :src="tortonImage" alt="Torton" />
            </div>
          </div>

          <div class="pedido-footer">
            <q-btn flat round color="primary" icon="mdi-eye" @click.stop="verPedido(item)">
              <q-tooltip>Ver detalles</q-tooltip>
            </q-btn>
            <q-chip :color="getStatusColor(item.status_order)" text-color="white" size="sm">
              {{ getStatusText(item.status_order) }}
            </q-chip>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { api } from "src/boot/axios";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";

import trailerImage from "src/assets/trailer-image.svg";
import tortonImage from "src/assets/torton-image.svg";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import { useDespachoOrdersStore } from "src/stores/despacho-orders-store";

const despacho = useDespachoOrdersStore();
//const notification = useNotificationAppStore()

const { pedidos } = storeToRefs(despacho);

const router = useRouter();
const filterStatus = ref("all");

onMounted(async () => {
  try {
    // Limpiar datos previos al cargar la página
    despacho.resetData();

    // Primero conectar el WebSocket
    await despacho.connect();
    // Luego obtener los datos
    await despacho.getAllOrders();
  } catch (error) {
    console.error('Error al cargar datos de despacho:', error);
    // Fallback: intentar cargar datos directamente
    await despacho.getAllOrders();
  }
});

// const filteredPedidos = computed(() => {
//   if (filterStatus.value === "all") {
//     return pedidos;
//   } else if (filterStatus.value === "editing") {
//     return pedidos.filter((p) => p.status_order === 6);
//   } else if (filterStatus.value === "ready") {
//     return pedidos.filter((p) => p.status_order !== 6);
//   }
//   return pedidos;
// });

const verPedido = (item) => {
  console.log(item);
  if (item.status_order === 6) return; // No permitir click en pedidos en edición
  despacho.setDataDespacho(item);
  router.push({ path: `/Despacho/${item.idRegister}` });
};

const getStatusColor = (status) => {
  switch (status) {
    case 6:
      return "negative";
    case 5:
      return "positive";
    case 4:
      return "warning";
    default:
      return "info";
  }
};

const getStatusText = (status) => {
  switch (status) {
    case 6:
      return "En edición";
    case 5:
      return "Listo";
    case 4:
      return "En proceso";
    default:
      return "Pendiente";
  }
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$card-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
$transition-speed: 0.3s;

.despacho-page {
  padding: 0;
  background-color: #f5f7fa;
  min-height: 100vh;

  .header-container {
    background-color: white;
    padding: 16px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 10;

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1400px;
      margin: 0 auto;
    }

    .title-section {
      .page-title {
        font-size: 28px;
        font-weight: 600;
        margin: 0;
        display: flex;
        align-items: center;
        color: var(--q-primary);
      }

      .page-subtitle {
        margin: 4px 0 0;
        color: #666;
        font-size: 14px;
      }
    }
  }

  .pedidos-container {
    padding: 24px;
    max-width: 1400px;
    margin: 0 auto;

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 0;
      color: #666;

      .empty-text {
        margin: 16px 0;
        font-size: 18px;
      }
    }

    .pedidos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .pedido-card {
      background-color: white;
      border-radius: $card-border-radius;
      box-shadow: $card-shadow;
      overflow: hidden;
      transition: transform $transition-speed, box-shadow $transition-speed;
      position: relative;
      cursor: pointer;

      .chip-editing {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
      }

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      &.editing {
        border: 2px solid #f44336;
        pointer-events: none;
        opacity: 0.5;

      }

      .editing-chip {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
      }

      .pedido-header {
        background-color: var(--q-primary);
        color: white;
        padding: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .anden-name {
          font-size: 18px;
          font-weight: 600;
        }

        .order-number {
          font-size: 14px;
          padding: 4px 8px;
        }
      }

      .pedido-content {
        padding: 16px;
        display: flex;
        min-height: 180px;

        .client-info {
          flex: 1;

          .info-row {
            display: flex;
            align-items: flex-start;
            margin-bottom: 8px;

            .q-icon {
              margin-right: 8px;
              color: var(--q-primary);
              min-width: 20px;
            }

            .info-text {
              font-size: 14px;
              line-height: 1.4;
              word-break: break-word;
            }

            &.address {
              margin-bottom: 12px;
            }
          }
        }

        .truck-image {
          width: 100px;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            max-width: 100%;
            max-height: 80px;
          }
        }
      }

      .pedido-footer {
        padding: 8px 16px;
        background-color: #f9f9f9;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid #eee;
      }
    }
  }
}

// Optimizaciones para tablets
@media (min-width: 600px) and (max-width: 1024px) {
  .despacho-page {
    .pedidos-container {
      padding: 16px;

      .pedidos-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 16px;
      }
    }
  }
}

// Ajustes para modo oscuro
body.body--dark {
  .despacho-page {
    background-color: #121212;

    .header-container {
      background-color: #1d1d1d;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

      .title-section {
        .page-subtitle {
          color: #aaa;
        }
      }
    }

    .pedidos-container {
      .pedido-card {
        background-color: #1d1d1d;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

        &:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }

        .pedido-footer {
          background-color: #2d2d2d;
          border-top: 1px solid #333;
        }
      }

      .empty-state {
        color: #aaa;
      }
    }
  }
}
</style>
