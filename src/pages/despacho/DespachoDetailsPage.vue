<template>
  <q-page padding class="despacho-details-page">
    <modal-add :modal="modal_add" :quantity="cantidad" :agregado="resto" :numero="number" :exc="excede" :action="accion"
      @close="closeModal" @add="addNumber" @delete="deleteLast" @save="addQuantity"></modal-add>

    <div class="content-container">
      <!-- Cabecera con información del cliente -->
      <div class="client-header-card">
        <div class="client-info">
          <div class="client-name">
            <q-icon name="mdi-account" size="28px" color="white" />
            <h4>{{ despacho?.client.toLocaleUpperCase() }} <span v-if="despacho.is_horizon === 1">(HORIZON)</span> </h4>
          </div>
          <div class="client-details">
            <div class="detail-item">
              <q-icon name="mdi-map-marker" size="22px" color="white" />
              <span>{{ despacho.address }}</span>
            </div>
            <div class="detail-item">
              <q-icon name="mdi-truck" size="22px" color="white" />
              <span>{{ despacho.truck }}</span>
            </div>
          </div>
          <div class="anden-badge">
            <span>ANDÉN</span>
            <h3>{{ despacho.loading_dock }}</h3>
          </div>
        </div>
        <div class="return-button" @click="returnAnden()">
          <q-icon name="mdi-home" size="32px" color="white" />
          <span>Volver</span>
        </div>
      </div>

      <!-- Progreso general del pedido -->
      <div class="order-progress-card">
        <div class="progress-header">
          <h5 class="progress-title">
            <q-icon name="mdi-chart-donut" class="q-mr-sm" />
            Progreso del pedido
          </h5>
          <q-chip v-if="despacho.editing === 1" color="negative" text-color="white" icon="mdi-pencil">
            En edición
          </q-chip>
          <q-chip :color="isOrderComplete ? 'positive' : 'warning'" text-color="white"
            :icon="isOrderComplete ? 'mdi-check-circle' : 'mdi-clock-outline'" v-else>
            {{ isOrderComplete ? "Completo" : "En proceso" }}
          </q-chip>
        </div>
        <q-linear-progress :value="progressValue" :color="progressColor" size="md" rounded class="q-mt-sm" />
        <div class="progress-stats">
          <span>{{ completedItems }} de {{ detalle_pedido.length }} productos
            completados</span>
          <span>{{ Math.round(progressValue * 100) }}%</span>
        </div>
      </div>

      <!-- Lista de productos -->
      <div class="products-list">
        <div class="product-card" v-for="(item, index) of detalle_pedido" :key="index" :class="{
          'product-complete':
            item.order_quantity === parseInt(item.dispatched_quantity),
        }">
          <div class="product-info">
            <div class="packaging-badge">{{ item.packaging_name }}</div>
            <div class="product-details">
              <h5 class="product-name">{{ item.fullname }}</h5>
              <div class="quantity-info">
                <div class="quantity-progress">
                  <q-linear-progress :value="parseInt(item.dispatched_quantity) / item.order_quantity
                    " :color="item.order_quantity === parseInt(item.dispatched_quantity)
                      ? 'positive'
                      : 'primary'
                      " size="xs" rounded />
                </div>
                <div class="quantity-text">
                  <span class="added-quantity">Agregado: {{ item.dispatched_quantity }} pz</span>
                  <span class="total-quantity">Total: {{ item.order_quantity }} pz</span>
                </div>
              </div>
              <div class="inventory-status">
                <q-chip :color="item.inventory_status === 'No existe en inventario'
                  ? 'negative'
                  : 'positive'
                  " text-color="white" size="sm">
                  {{ item.inventory_status }}
                </q-chip>
              </div>
            </div>
          </div>
          <div class="product-actions">
            <q-btn round color="negative" icon="mdi-minus" size="md" class="action-button"
              @click="agregarProducto(item, 'restar')" v-if="item.dispatched_quantity > 0"
              :disable="despacho.editing === 1 || item.inventory_status === 'No existe en inventario'">
              <q-tooltip>Restar producto</q-tooltip>
            </q-btn>
            <q-btn round color="positive" icon="mdi-plus" size="md" class="action-button"
              @click="agregarProducto(item, 'sumar')" :disable="despacho.editing === 1 ||
                item.inventory_status === 'No existe en inventario'
                ">
              <q-tooltip>Agregar producto</q-tooltip>
            </q-btn>
          </div>
        </div>
      </div>

      <!-- Botón de finalizar -->
      <!-- <div class="finish-section">
        <q-btn label="FINALIZAR ORDEN" class="finish-button" size="lg" :color="isOrderComplete ? 'positive' : 'grey-7'"
          :disable="!isOrderComplete" icon-right="mdi-check-circle" @click="finalizarOrden" />
      </div> -->
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from "vue";
import { api } from "src/boot/axios";
import { useRoute } from "vue-router";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";

const route = useRoute();
const router = useRouter();
const $q = useQuasar();

//import components
import modalAdd from "src/components/Despacho/modalAdd.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import { useDespachoOrdersStore } from "src/stores/despacho-orders-store";
const despacho = useDespachoOrdersStore();

const detalle_pedido = computed(() => despacho.detalle_pedido);

const notification = useNotificationAppStore();

onMounted(async () => {
  await despacho.getDetailPedido(route.params.id);
  await despacho.connect();
});

onUnmounted(() => {
  // Limpiar el store al salir del componente
  despacho.resetData();
});

// let detalle_pedido = ref([]);
// const getDetailPedido = async (id) => {
//   try {
//     const response = await api.get(`convertidora/dispatchOrders/${id}`);
//     if (response.status == 200 || response.status == 201) {
//       detalle_pedido.value = response.data.map((i, index) => {
//         i.indice = index;
//         i.fullname = `${i.code}-${i.product_name}`;
//         return i;
//       });
//     }
//   } catch (e) {
//     console.log(e);
//   }
// };

const modal_add = ref(false);
const number = ref("");
const cantidad = ref(null);
const resto = ref(null);
const accion = ref("");

const agregarProducto = (item, act) => {
  accion.value = act;
  cantidad.value = item.order_quantity;
  resto.value = parseInt(item.dispatched_quantity);
  modelDispatch.purcharse_id = item.order_id;
  modelDispatch.detail_id = item.id;
  modal_add.value = true;
};

const addNumber = (num) => {
  let bult = num.toString();
  number.value += bult;
};

// Borrar última cifra
const deleteLast = () => {
  number.value = number.value.slice(0, -1);
};

const excede = computed(() => {
  if (accion.value === "restar") return false;
  if (number.value === "") return false;
  if (parseInt(number.value) === 0) return false;
  if (parseInt(number.value) > parseInt(cantidad.value)) {
    return true;
  }
  if (parseInt(number.value) + resto.value > parseInt(cantidad.value))
    return true;
  return false;
});

const isOrderComplete = computed(() => {
  return detalle_pedido.value.every(
    (item) => item.order_quantity === parseInt(item.dispatched_quantity)
  );
});

// Calcular el progreso general del pedido
const progressValue = computed(() => {
  if (detalle_pedido.value.length === 0) return 0;

  const totalItems = detalle_pedido.value.length;
  const completedItems = detalle_pedido.value.filter(
    (item) => item.order_quantity === parseInt(item.dispatched_quantity)
  ).length;

  return completedItems / totalItems;
});

const progressColor = computed(() => {
  if (progressValue.value === 1) return "positive";
  if (progressValue.value > 0.7) return "secondary";
  if (progressValue.value > 0.3) return "primary";
  return "warning";
});

const completedItems = computed(() => {
  return detalle_pedido.value.filter(
    (item) => item.order_quantity === parseInt(item.dispatched_quantity)
  ).length;
});

const modelDispatch = reactive({
  purcharse_id: null,
  detail_id: null,
  quantity: null,
  is_horizon: null,
});

const addQuantity = async (cantidad) => {
  try {
    if (accion.value === "restar") {
      if (parseInt(cantidad) > resto.value) {
        notification.setActiveNotification(
          "warning",
          "mdi-alert",
          "La cantidad a restar es mayor a lo que se ha agregado"
        );
        return;
      }
    }
    let num = parseInt(cantidad);
    num = accion.value === "sumar" ? num : num * -1;
    modelDispatch.quantity = num;
    modelDispatch.is_horizon = despacho.is_horizon;
    const response = await api.post(
      `convertidora/dispatchOrders`,
      modelDispatch
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      despacho.getDetailPedido(route.params.id);
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const closeModal = () => {
  number.value = "";
  cantidad.value = null;
  resto.value = null;
  accion.value = "";
  modal_add.value = false;
};

const returnAnden = () => {
  $q.dialog({
    title: "Confirmar regreso",
    message: "¿Está seguro que desea regresar al listado de pedidos?",
    cancel: true,
    persistent: true,
  }).onOk(() => {
    // Limpiar el store antes de navegar
    despacho.resetData();
    router.push({ path: `/despacho` });
  });
};

const finalizarOrden = () => {
  if (!isOrderComplete.value) return;

  $q.dialog({
    title: "Confirmar finalización",
    message: "¿Está seguro que desea finalizar esta orden de despacho?",
    cancel: true,
    persistent: true,
  }).onOk(() => {
    // Aquí iría la lógica para finalizar la orden
    despacho.resetData();
    router.push({ path: `/despacho` });
  });
};

// Watch para cerrar el modal cuando editing cambie a 1
watch(
  () => despacho.editing,
  (newValue) => {
    if (newValue === 1 && modal_add.value) {
      closeModal();
      notification.setActiveNotification(
        "warning",
        "mdi-alert",
        "El pedido ha entrado en modo edición. Modal cerrado automáticamente."
      );
    }
  }
);
</script>

<style lang="scss">
// Variables
$border-radius: 12px;
$card-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
$transition-speed: 0.3s;

.despacho-details-page {
  background-color: #f5f7fa;
  min-height: 100vh;

  .content-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  // Cabecera con información del cliente
  .client-header-card {
    background: #0967AB;
    background: linear-gradient(90deg, rgba(9, 103, 171, 1) 0%, rgba(64, 154, 218, 1) 50%);
    border-radius: $border-radius;
    padding: 20px;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: $card-shadow;

    .client-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      position: relative;

      .client-name {
        display: flex;
        align-items: center;
        gap: 10px;

        h4 {
          margin: 0;
          font-size: 22px;
          font-weight: 600;
        }
      }

      .client-details {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;

        .detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
        }
      }

      .anden-badge {
        position: absolute;
        top: -5px;
        right: 30px;
        background-color: #0d1b2aa0;
        padding: 8px 16px;
        border-radius: 8px;
        text-align: center;

        span {
          font-size: 12px;
          opacity: 0.8;
          display: block;
        }

        h3 {
          margin: 0;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: 1px;
        }
      }
    }

    .return-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      background-color: rgba(0, 0, 0, 0.2);
      padding: 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color $transition-speed;

      &:hover {
        background-color: rgba(0, 0, 0, 0.3);
      }

      span {
        font-size: 14px;
        margin-top: 4px;
      }
    }
  }

  // Tarjeta de progreso
  .order-progress-card {
    background-color: white;
    border-radius: $border-radius;
    padding: 16px;
    box-shadow: $card-shadow;

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;

      .progress-title {
        margin: 0;
        font-size: 16px;
        font-weight: 500;
        color: #333;
        display: flex;
        align-items: center;
      }
    }

    .progress-stats {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      color: #666;
      margin-top: 8px;
    }
  }

  // Lista de productos
  .products-list {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .product-card {
      background-color: white;
      border-radius: $border-radius;
      padding: 16px;
      box-shadow: $card-shadow;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: transform $transition-speed, box-shadow $transition-speed;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
      }

      &.product-complete {
        border-left: 4px solid var(--q-positive);
      }

      .product-info {
        display: flex;
        align-items: center;
        gap: 16px;
        flex: 1;

        .packaging-badge {
          background-color: #f0f0f0;
          color: #333;
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          min-width: 100px;
          text-align: center;
        }

        .product-details {
          flex: 1;

          .product-name {
            margin: 0 0 8px 0;
            font-size: 16px;
            font-weight: 500;
          }

          .quantity-info {
            display: flex;
            flex-direction: column;
            gap: 6px;

            .quantity-progress {
              width: 100%;
              max-width: 300px;
            }

            .quantity-text {
              display: flex;
              justify-content: space-between;
              font-size: 13px;
              max-width: 300px;

              .added-quantity {
                color: var(--q-primary);
              }

              .total-quantity {
                font-weight: 500;
              }
            }
          }
        }
      }

      .product-actions {
        display: flex;
        gap: 8px;

        .action-button {
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;

          &:hover {
            transform: scale(1.05);
          }
        }
      }
    }
  }

  // Sección de finalizar
  .finish-section {
    margin-top: 20px;
    display: flex;
    justify-content: center;

    .finish-button {
      width: 100%;
      max-width: 400px;
      height: 54px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s, box-shadow 0.2s;

      &:not(:disabled):hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
      }
    }
  }
}

// Optimizaciones para tablets
@media (min-width: 600px) and (max-width: 1024px) {
  .despacho-details-page {
    padding: 16px;

    .client-header-card {
      padding: 16px;

      .client-info {
        .client-name h4 {
          font-size: 20px;
        }

        .client-details .detail-item {
          font-size: 14px;
        }

        .anden-badge {
          right: 115px;
          padding: 6px 12px;

          h3 {
            font-size: 24px;
          }
        }
      }
    }

    .products-list {
      .product-card {
        padding: 12px;

        .product-info {
          gap: 12px;

          .packaging-badge {
            min-width: 80px;
            padding: 6px 10px;
            font-size: 13px;
          }

          .product-details {
            .product-name {
              font-size: 15px;
            }
          }
        }
      }
    }
  }
}

// Ajustes para modo oscuro
body.body--dark {
  .despacho-details-page {
    background-color: #121212;

    .client-header-card {
      background: linear-gradient(135deg,
          var(--q-secondary) 0%,
          darken(#26a69a, 15%) 100%);
    }

    .order-progress-card {
      background-color: #1e1e1e;
    }

    .products-list {
      .product-card {
        background-color: #1e1e1e;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

        .packaging-badge {
          background-color: #333;
          color: #fff;
        }

        .product-details {
          .product-name {
            color: #fff;
          }
        }
      }
    }

    .finish-section {
      .finish-button {
        background-color: #333;
        color: #fff;
      }
    }
  }
}
</style>
