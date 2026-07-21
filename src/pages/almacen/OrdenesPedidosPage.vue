<template>
  <q-page padding>
    <modal-pedido :modal="modal_pedido" :details="detalle_pedido" :pedido="pedido" :loadings="andenes"
      @close="closeModal" @selected="selectedAnden"></modal-pedido>

    <modal-confirm :anden="nameAnden" :modal="modal_confirm" @close="closeModalConfirm"
      @save="asignarAndenPedido"></modal-confirm>

    <!-- Nuevo componente modal para procesar orden -->
    <modal-detalle-orden :modal="modal_detalle_orden" :numOrder="num_order" :detalles="detalle_pedido"
      @close="closeModalDetalleOrden" @procesar="procesarOrden"></modal-detalle-orden>

    <modal-confirm-cancel :modal="modal_confirm_cancel" :num_orden="dataRemove.num_orden" :anden="dataRemove.anden"
      @close="closeModalConfirmCancel" @save="confirmarCancelacion"></modal-confirm-cancel>

    <!-- Nuevo modal para mover pedido de andén -->
    <modal-move-anden :modal="modal_mover_anden" :numOrder="pedidoAMover.num_order" :andenes="andenes"
      :anden-actual-id="pedidoAMover.loading_id" @close="closeModalMoverAnden"
      @mover="moverPedidoAnden"></modal-move-anden>

    <!-- Encabezado con título y acciones -->
    <div class="row q-mb-md">
      <div class="col-12 col-md-6">
        <h5 class="text-h5 q-mt-none q-mb-sm text-weight-bold">
          <q-icon name="mdi-truck-delivery" color="primary" size="32px" class="q-mr-sm" />
          Gestión de Andenes y Pedidos
        </h5>
        <!-- <p class="text-subtitle3 q-mt-none text-grey-8">
          Administra los andenes de carga y asigna pedidos para despacho
        </p> -->
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <!-- Sección de Andenes -->
      <div class="col-12 col-md-9">
        <q-card class="andenes-card">
          <q-card-section class="q-pa-md bg-grey-2">
            <div class="text-subtitle1 text-weight-medium flex items-center">
              <q-icon name="mdi-warehouse" color="secondary" size="24px" class="q-mr-sm" />
              Andenes de Carga
              <q-badge color="primary" class="q-ml-sm">{{
                andenes.length
                }}</q-badge>
            </div>
          </q-card-section>

          <q-card-section class="q-pa-md">
            <div class="container-anden-item">
              <div class="item-anden" v-for="anden of andenes" :key="anden.id"
                :class="{ 'anden-ocupado': anden.truck, 'editing': anden.editing === 1 }">
                <div class="anden-header">
                  <img src="../../../public/icon_anden_carga.png" alt="Icono Anden" width="80px" />
                  <p class="anden-name">{{ anden.name }}</p>
                  <div v-if="!anden.editing || anden.editing === 2 || anden.editing === 0">
                    <q-chip icon="mdi-check-circle" color="positive" v-if="anden.status_order === 8">
                      Pedido Completo
                    </q-chip>
                    <q-chip v-else :color="anden.truck ? 'negative' : 'positive'" :icon="anden.truck
                      ? 'mdi-truck-alert'
                      : 'mdi-truck-delivery-outline'
                      " text-color="white" class="chip-alert">
                      {{ anden.estado_anden }}
                    </q-chip>
                  </div>
                  <div v-else>
                    <q-chip color="warning" text-color="white" icon="mdi-alert">
                      En edición
                    </q-chip>
                  </div>

                  <q-chip v-if="anden.num_order" color="secondary" text-color="white" icon="mdi-package-variant">
                    {{ anden.num_order }}
                  </q-chip>
                </div>

                <div class="anden-content">
                  <img v-if="anden.truck" src="../../assets/torton-image.svg" alt="Camión" class="ocupado" />

                  <div class="actiones-botones " style="display: flex; justify-content: space-between;"
                    v-if="anden.editing !== 1">
                    <q-btn color="negative" label="Cancelar" icon="mdi-close" size="sm"
                      v-if="anden.status_order === 2 || anden.status_order === 8" style="width: 48%;"
                      @click="cancelarPedido(anden)">
                      <q-tooltip>Cancelar pedido</q-tooltip>
                    </q-btn>
                    <q-btn color="secondary" label="Mover" icon="mdi-file-move" size="sm"
                      v-if="anden.status_order === 2" style="width: 48%;" @click="abrirModalMoverAnden(anden)">
                      <q-tooltip>Mover de anden</q-tooltip>
                    </q-btn>
                  </div>
                  <div class="detail-client q-mt-md" v-if="anden.status_order === 2 || anden.status_order === 6">
                    <div class="client-info-item">
                      <q-icon name="mdi-account" color="primary" size="20px" />
                      <span class="text-weight-medium">{{
                        anden.nameClient
                        }}</span>
                    </div>

                    <div class="client-info-item">
                      <q-icon name="mdi-map" color="deep-orange" size="20px" />
                      <span>{{ anden.state }} - {{ anden.city }}</span>
                    </div>

                    <div class="client-info-item">
                      <q-icon name="mdi-map-marker" color="red" size="20px" />
                      <span>{{ anden.address }}</span>
                    </div>
                  </div>
                  <div class="detail-client q-mt-md text-center" v-else-if="anden.status_order === 8">
                    <q-btn label="Procesar" color="secondary" icon="mdi-check-circle"
                      @click="getDetailOrderProcesar(anden)"></q-btn>
                  </div>

                  <div class="empty-anden-message" v-else>
                    <q-icon name="mdi-truck-check" size="36px" color="positive" />
                    <span class="text-positive">Disponible para asignación</span>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de Pedidos -->
      <div class="col-12 col-md-3">
        <q-card class="pedidos-card">
          <q-card-section class="q-pa-md bg-grey-2">
            <div class="text-subtitle1 text-weight-medium flex items-center justify-between">
              <div class="flex items-center">
                <q-icon name="mdi-clipboard-list" color="secondary" size="24px" class="q-mr-sm" />
                Pedidos Pendientes
                <q-badge color="primary" class="q-ml-sm">{{
                  pedidos.length
                  }}</q-badge>
              </div>
              <q-btn flat round dense icon="mdi-filter-variant" color="primary">
                <q-tooltip>Filtrar pedidos</q-tooltip>
              </q-btn>
            </div>
          </q-card-section>

          <q-card-section class="q-pa-md pedidos-list">
            <div v-for="item of pedidos" :key="item.id" class="item-pedido q-mb-sm" :class="{
              priority: item.priority === 1,
              asignado: item.id_status === 2,
            }" @click="getDetailPedido(item)">
              <div class="pedido-header">
                <div class="pedido-number">
                  <q-icon name="mdi-pound" size="14px" class="q-mr-xs" />
                  <span class="orden" :class="{ asignando: item.id_status === 2 }">
                    {{ item.num_order }}
                  </span>
                </div>
                <q-chip dense size="sm" :color="item.id_status === 2 ? 'blue' : 'orange'" text-color="white"
                  class="status-chip">
                  <span v-if="item.id_status === 2" style="text-transform: uppercase;"> {{ item.anden }} </span>
                  <span v-else>{{ item.order_status }}</span>
                </q-chip>
              </div>

              <div class="pedido-content">
                <div class="pedido-info-row">
                  <q-icon name="mdi-account" color="primary" size="16px" />
                  <span class="info-text">{{ item.nameClient }}</span>
                </div>

                <div class="pedido-info-row">
                  <q-icon name="mdi-truck" color="secondary" size="16px" />
                  <span class="info-text">{{ item.transport }}</span>
                </div>

                <div class="pedido-info-row">
                  <q-icon name="mdi-map-marker" color="deep-orange" size="16px" />
                  <span class="info-text address-text">
                    {{ item.city }}, {{ item.state }}
                  </span>
                </div>
              </div>

              <div class="pedido-footer">
                <q-chip dense size="sm" color="primary" text-color="white" icon="mdi-package-variant">
                  {{ item.total_products }}
                </q-chip>
                <q-btn flat round dense color="secondary" icon="mdi-eye" size="sm" class="view-btn">
                  <q-tooltip>Ver detalles</q-tooltip>
                </q-btn>
              </div>
            </div>
            <div v-if="pedidos.length === 0" class="empty-pedidos text-center">
              <q-icon name="mdi-clipboard-text-off" size="48px" color="grey-6" />
              <p class="text-grey-8 text-center q-mt-sm">
                No hay pedidos pendientes
              </p>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { api } from "src/boot/axios";
import { storeToRefs } from "pinia";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

import modalPedido from "src/components/ordenes/modalPedido.vue";
import modalConfirm from "src/components/ordenes/modalConfirm.vue";
import modalDetalleOrden from "src/components/ProcesarOrdenes/modalDetalleOrden.vue";
import modalConfirmCancel from "src/components/ordenes/modalConfirmCancel.vue";
import modalMoveAnden from "src/components/ordenes/modalMoveAnden.vue";

const notification = useNotificationAppStore();

import { useAlmacenStore } from "src/stores/almacen-store";
const almacenWebSocket = useAlmacenStore();

import { useOrdersStore } from "src/stores/orders-store";
const orderStore = useOrdersStore();

const { pedidos } = storeToRefs(orderStore);
const { andenes } = storeToRefs(almacenWebSocket);

onMounted(() => {
  almacenWebSocket.connect();
  orderStore.connect();
});


const modal_pedido = ref(false);
let pedido = reactive({});
let detalle_pedido = ref([]);
const getDetailPedido = async (item) => {
  try {
    pedido = Object.assign({}, item);
    let id = item.id;
    const response = await api.get(`convertidora/orders/detail/${id}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
      modal_pedido.value = true;
    }
  } catch (e) {
    console.log(e);
  }
};

const num_order = ref(null);
const modal_detalle_orden = ref(false);
const idOrder = ref(null);
const getDetailOrderProcesar = async (item) => {
  try {
    num_order.value = item.num_order;
    idOrder.value = item.id_order;
    const response = await api.get(`convertidora/orders/detail/${item.id_order}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
      modal_detalle_orden.value = true;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los detalles del pedido"
    );
  }
};

const closeModalDetalleOrden = () => {
  num_order.value = null;
  idOrder.value = null;
  modal_detalle_orden.value = false;
};

const procesarOrden = async (sello) => {
  try {
    let data = {
      id: idOrder.value,
      sello: sello,
    };

    const response = await api.post(`convertidora/procesarSalida`, data);

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );

      // Cerrar el modal
      modal_detalle_orden.value = false;

      // Refrescar datos
      //getAllPedidos();
      orderStore.getAllOrders();
      almacenWebSocket.getAllAndenes();

      // Abrir el PDF en el navegador
      if (response.data.pdf_url) {
        openPdfReport(response.data.pdf_url);
      }
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al procesar la orden"
    );
  }
};

/**
 * Abre el reporte PDF en el navegador
 * @param {string} pdfUrl - URL relativa del PDF
 */
const openPdfReport = (pdfUrl) => {
  // Construir la URL completa
  const API_URL = process.env.API_URL || "";
  const fullUrl = pdfUrl.startsWith("/api")
    ? `${API_URL}${pdfUrl.substring(4)}` // Quitar '/api/' si está presente
    : `${API_URL}${pdfUrl}`;

  // Intentar abrir en una nueva pestaña
  const newWindow = window.open(fullUrl, "_blank");

  // Si el navegador bloquea la apertura de la nueva ventana, ofrecer alternativa
  if (
    !newWindow ||
    newWindow.closed ||
    typeof newWindow.closed === "undefined"
  ) {
    // Método alternativo usando fetch para garantizar la descarga
    fetch(fullUrl)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `Orden-${idOrder.value}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error("Error al descargar el PDF:", error);
        // Si falla, intentamos abrir directamente
        window.location.href = fullUrl;
      });
  }
};

const nameAnden = ref("");
const idAnden = ref(null);
const modal_confirm = ref(false);
const selectedAnden = (item) => {
  nameAnden.value = item.name;
  idAnden.value = item.id;
  modal_confirm.value = true;
  console.log(item);
};

const asignarAndenPedido = async () => {
  try {
    let data = {
      loading_id: idAnden.value,
      status_id: 2,
      name_anden: nameAnden.value,
    };

    const response = await api.put(
      `convertidora/orders/asigned/${pedido.id}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      //getAllPedidos();
      almacenWebSocket.getAllAndenes();
      closeModalConfirm();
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

const dataRemove = reactive({
  id_orden: null,
  num_orden: null,
  anden: null,
})
const modal_confirm_cancel = ref(false);
const cancelarPedido = (item) => {
  dataRemove.id_orden = item.id_order;
  dataRemove.num_orden = item.num_order;
  dataRemove.anden = item.name;
  modal_confirm_cancel.value = true;
};

const confirmarCancelacion = async () => {
  try {
    const response = await api.post(
      `convertidora/removeOrderLoadingDock`,
      dataRemove
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      orderStore.getAllOrders();
      almacenWebSocket.getAllAndenes();

    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cancelar el pedido"
    );
  } finally {
    closeModalConfirmCancel();
  }
};

const closeModalConfirmCancel = () => {
  dataRemove.id_orden = null;
  dataRemove.num_orden = null;
  dataRemove.anden = null;
  modal_confirm_cancel.value = false;
};

const closeModal = () => {
  pedido = {};
  modal_pedido.value = false;
};

const closeModalConfirm = () => {
  nameAnden.value = false;
  idAnden.value = null;
  modal_confirm.value = false;
};

const modal_mover_anden = ref(false);

const pedidoAMover = reactive({
  id_order: null,
  num_order: '',
  anden: '',
  loading_id: null
});
const abrirModalMoverAnden = (item) => {
  pedidoAMover.id_order = item.id_order;
  pedidoAMover.num_order = item.num_order;
  pedidoAMover.anden = item.name;
  pedidoAMover.loading_id = item.loading_id;
  modal_mover_anden.value = true;
};

const closeModalMoverAnden = () => {
  pedidoAMover.id_order = null;
  pedidoAMover.num_order = '';
  pedidoAMover.anden = '';
  pedidoAMover.loading_id = null;
  modal_mover_anden.value = false;
};

// Función para mover el pedido de andén
const moverPedidoAnden = async (data) => {
  try {
    const payload = {
      order_id: pedidoAMover.id_order,
      loading_dock_id: data.andenId
    };

    const response = await api.post('convertidora/moveOrderLoadingDock', payload);

    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        `Pedido movido exitosamente a ${data.andenName}`
      );

      // Refrescar datos
      orderStore.getAllOrders();
      almacenWebSocket.getAllAndenes();

      // Cerrar modal
      closeModalMoverAnden();
    }
  } catch (error) {
    console.error('Error al mover pedido:', error);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      error.response?.data?.message || "Error al mover el pedido de andén"
    );
  }
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos para las tarjetas principales
.andenes-card,
.pedidos-card {
  border-radius: $card-border-radius;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: box-shadow $transition-speed;
  height: calc(100vh - 180px);
  display: flex;
  flex-direction: column;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }
}

// Contenedor de andenes
.container-anden-item {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 10px 0;
  height: 600px;
  overflow-y: scroll;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }

  // Estilo para cada andén
  .item-anden {
    width: 200px;
    height: 390px;
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: transform $transition-speed, box-shadow $transition-speed;
    cursor: pointer;
    position: relative;
    border: 2px solid #e0e0e0;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
    }

    &.anden-ocupado {
      border-color: #ff5252;
    }

    &.editing {
      cursor: not-allowed !important;
    }

    // Cabecera del andén
    .anden-header {
      padding: 15px;
      text-align: center;
      position: relative;
      background-color: #f5f5f5;

      .anden-name {
        font-size: 18px;
        font-weight: 700;
        margin: 10px 0 0;
        color: $secondary;
        text-transform: uppercase;
      }

      .chip-alert {
        position: absolute;
        left: 50%;
        top: 13px;
        transform: translate(-50%, -50%);
        z-index: 1;
      }
    }

    // Contenido del andén
    .anden-content {
      padding: 15px;
      position: relative;
      min-height: 150px;
      display: flex;
      flex-direction: column;
      justify-content: center;

      .ocupado {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 120px;
        transform: translate(-50%, -80%);
        z-index: 0;
        opacity: 0.7;
      }

      .detail-client {
        position: relative;
        z-index: 1;
        background-color: rgba(255, 255, 255, 0.85);
        padding: 10px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

        .client-info-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 8px;

          .q-icon {
            margin-right: 8px;
            margin-top: 2px;
          }

          span {
            font-size: 11px;
            line-height: 1.3;
          }
        }
      }

      .empty-anden-message {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        height: 100%;

        span {
          margin-top: 10px;
          font-size: 14px;
        }
      }
    }
  }
}

// Lista de pedidos
.pedidos-list {
  overflow-y: auto;
  height: calc(100vh - 260px);
  padding-right: 10px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }

  // Estilo para cada pedido - COMPACTO
  .item-pedido {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
    position: relative;
    border-left: 3px solid $secondary;
    padding: 8px 12px;
    min-height: 80px;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12);
    }

    &.priority {
      border-left-color: #f2c037;
      background-color: #fffbf0;
    }

    &.asignado {
      border-left-color: #1976d2;
      background-color: #f3f8ff;
    }

    // Header compacto
    .pedido-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;

      .pedido-number {
        display: flex;
        align-items: center;

        .orden {
          font-weight: 600;
          font-size: 14px;
          color: $secondary;

          &.asignando {
            color: #1976d2;
          }
        }
      }

      .status-chip {
        font-size: 10px;
        height: 20px;
      }
    }

    // Contenido compacto
    .pedido-content {
      margin-bottom: 8px;

      .pedido-info-row {
        display: flex;
        align-items: center;
        margin-bottom: 4px;
        gap: 6px;

        &:last-child {
          margin-bottom: 0;
        }

        .info-text {
          font-size: 12px;
          line-height: 1.2;
          color: #555;
          font-weight: 500;

          &.address-text {
            font-weight: 400;
            color: #666;
          }
        }
      }
    }

    // Footer compacto
    .pedido-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .q-chip {
        font-size: 10px;
        height: 22px;
      }

      .view-btn {
        width: 24px;
        height: 24px;
      }
    }
  }

  // Estado vacío
  .empty-pedidos {
    padding: 40px 20px;

    .q-icon {
      margin-bottom: 16px;
    }

    p {
      margin: 0;
      font-size: 14px;
    }
  }
}
</style>
