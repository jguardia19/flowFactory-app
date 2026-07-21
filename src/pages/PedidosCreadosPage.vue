<template>
  <q-page padding>
    <!-- Modal de detalle -->
    <modal-detail-pedido-creado :modal="modal_detail" :pedido="pedidoSeleccionado" :details="detalle_pedido"
      @close="closeModal" @edit="editPedido" />

    <!-- Modal de confirmación para eliminar -->
    <modal-confirm-delete :modal="modal_confirm_delete" :pedido="pedidoAEliminar" :loading="loadingDelete"
      @close="closeModalConfirmDelete" @confirm="confirmarEliminacion" />

    <div class="row q-col-gutter-md">
      <!-- Encabezado -->
      <div class="col-12">
        <div class="row items-center justify-between q-mb-md">
          <div class="col-auto">
            <h5 class="text-h5 q-mt-none q-mb-none text-weight-bold">
              <q-icon name="mdi-clipboard-text" color="primary" size="32px" class="q-mr-sm" />
              Pedidos Creados
            </h5>
            <p class="text-grey-7 q-mb-none">
              Visualiza todos los pedidos creados
            </p>
          </div>
          <div class="col-auto">
            <q-chip color="primary" text-color="white" icon="mdi-tag" size="md">
              {{ pedidos.length }} pedidos
            </q-chip>
          </div>
        </div>
      </div>

      <!-- Estadísticas rápidas -->
      <div class="col-12">
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-3">
            <q-card class="bg-primary text-white stats-card">
              <q-card-section class="q-pa-md">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-clipboard-list" size="36px" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">{{ pedidos.length }}</div>
                    <div class="text-caption">Total Pedidos</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-secondary text-white stats-card">
              <q-card-section class="q-pa-md">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-package-variant" size="36px" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">{{ totalProductos }}</div>
                    <div class="text-caption">Total Productos</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-accent text-white stats-card">
              <q-card-section class="q-pa-md">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-account-group" size="36px" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">{{ clientesUnicos }}</div>
                    <div class="text-caption">Clientes</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-positive text-white stats-card">
              <q-card-section class="q-pa-md">
                <div class="row items-center no-wrap">
                  <div class="col-auto">
                    <q-icon name="mdi-calendar-today" size="36px" />
                  </div>
                  <div class="col">
                    <div class="text-h6 text-weight-bold">{{ pedidosHoy }}</div>
                    <div class="text-caption">Pedidos Hoy</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>

      <!-- Lista de pedidos -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-format-list-bulleted" class="q-mr-sm" />
              Lista de Pedidos
            </div>

            <div v-if="pedidos.length === 0" class="text-center q-pa-lg">
              <q-icon name="mdi-clipboard-text-off" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay pedidos creados
              </div>
            </div>

            <div v-else class="row q-col-gutter-md">
              <div v-for="pedido in pedidos" :key="pedido.id" class="col-12 col-md-6 col-lg-4">
                <q-card class="pedido-card" bordered>
                  <q-card-section class="q-pb-none">
                    <div class="row items-center no-wrap">
                      <div class="col">
                        <div class="text-h6 text-primary text-weight-bold">
                          {{ pedido.num_order }}
                        </div>
                        <div class="text-subtitle2 text-grey-7">
                          <q-icon name="mdi-calendar" size="16px" class="q-mr-xs" />
                          {{ formatDate(pedido.created_at) }}
                        </div>
                      </div>
                      <div class="col-auto">
                        <q-chip color="orange" text-color="white" icon="mdi-clock" size="sm">
                          {{ pedido.order_status }}
                        </q-chip>
                      </div>
                    </div>
                  </q-card-section>

                  <q-card-section>
                    <div class="pedido-info">
                      <div class="info-row">
                        <q-icon name="mdi-account" size="18px" color="secondary" class="q-mr-sm" />
                        <span class="text-weight-medium">{{ pedido.nameClient }}</span>
                      </div>
                      <div class="info-row">
                        <q-icon name="mdi-map-marker" size="18px" color="grey-6" class="q-mr-sm" />
                        <span class="text-grey-8">{{ pedido.city }}, {{ pedido.state }}</span>
                      </div>
                      <div class="info-row">
                        <q-icon name="mdi-truck" size="18px" color="grey-6" class="q-mr-sm" />
                        <span class="text-grey-8">{{ pedido.transport }}</span>
                      </div>
                      <div class="info-row">
                        <q-icon name="mdi-package-variant" size="18px" color="accent" class="q-mr-sm" />
                        <span class="text-weight-medium text-accent">{{ pedido.total_products }} productos</span>
                      </div>
                    </div>
                  </q-card-section>

                  <q-card-actions align="right" class="q-pt-none">
                    <q-btn flat color="primary" icon="mdi-eye" label="Ver Detalle" size="sm"
                      @click="verDetalle(pedido)" />
                    <q-btn flat color="negative" icon="mdi-delete" label="Eliminar" size="sm"
                      @click="confirmarEliminarPedido(pedido)" />
                  </q-card-actions>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { ref, onMounted, computed } from "vue";
import modalDetailPedidoCreado from "src/components/Pedidos/modalDetailPedidoCreado.vue";
import modalConfirmDelete from "src/components/Pedidos/modalConfirmDelete.vue";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

const notification = useNotificationAppStore();

let pedidos = ref([]);
const modal_detail = ref(false);
const pedidoSeleccionado = ref({});
const detalle_pedido = ref([]);
const modal_confirm_delete = ref(false);
const pedidoAEliminar = ref({});
const loadingDelete = ref(false);

const getAllPedidos = async () => {
  try {
    const response = await api.get(`convertidora/orders/status/1`);
    if (response.status == 200 || response.status == 201) {
      pedidos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const verDetalle = async (pedido) => {
  try {
    pedidoSeleccionado.value = pedido;
    const response = await api.get(`convertidora/orders/detail/${pedido.id}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
      modal_detail.value = true;
    }
  } catch (e) {
    console.log(e);
  }
};

const closeModal = () => {
  modal_detail.value = false;
  pedidoSeleccionado.value = {};
  detalle_pedido.value = [];
};

const editPedido = (pedido) => {
  // Implementar lógica de edición
  console.log('Editar pedido:', pedido);
  closeModal();
};

const confirmarEliminarPedido = (pedido) => {
  pedidoAEliminar.value = pedido;
  modal_confirm_delete.value = true;
};

const closeModalConfirmDelete = () => {
  modal_confirm_delete.value = false;
  pedidoAEliminar.value = {};
  loadingDelete.value = false;
};

const confirmarEliminacion = async () => {
  try {
    loadingDelete.value = true;
    const response = await api.put(`convertidora/orders/anuled/${pedidoAEliminar.value.id}`, {});

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        "Pedido eliminado correctamente"
      );

      // Actualizar la lista de pedidos
      await getAllPedidos();

      // Cerrar modal
      closeModalConfirmDelete();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al eliminar el pedido"
    );
  } finally {
    loadingDelete.value = false;
  }
};

// Computed properties para estadísticas
const totalProductos = computed(() => {
  return pedidos.value.reduce((sum, pedido) => sum + (pedido.total_products || 0), 0);
});

const clientesUnicos = computed(() => {
  const clientes = new Set(pedidos.value.map(pedido => pedido.client_id));
  return clientes.size;
});

const pedidosHoy = computed(() => {
  const hoy = new Date().toISOString().split('T')[0];
  return pedidos.value.filter(pedido => {
    if (!pedido.created_at) return false;
    const fechaPedido = new Date(pedido.created_at).toISOString().split('T')[0];
    return fechaPedido === hoy;
  }).length;
});

// Función para formatear fecha
const formatDate = (dateString) => {
  if (!dateString) return 'Sin fecha';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

onMounted(async () => {
  try {
    await getAllPedidos();
  } catch (e) {
    console.log(e);
  }
});
</script>

<style lang="scss" scoped>
.pedido-card {
  transition: all 0.3s ease;
  border-radius: 12px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
}

.pedido-info {
  .info-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    font-size: 14px;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.stats-card {
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  }
}
</style>
