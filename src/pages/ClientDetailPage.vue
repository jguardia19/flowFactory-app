<template>
  <q-page padding class="client-detail-page">
    <modal-add-address :title="titleModal" :action="accion" :datos="modelAddress" :modal="modal_create"
      @close="closeModal" @save="saveAddress"></modal-add-address>

    <modal-client :datos="modelClient" :modal="modal_client" :title="tituloCliente" :action="accionForm"
      @close="closeModalClient" @updated="updatedClient"></modal-client>

    <!-- Breadcrumb y encabezado -->
    <div class="row q-mb-md">
      <div class="col-12">
        <div class="breadcrumb">
          <router-link :to="clientesListPath" class="text-primary">
            <q-icon name="mdi-account-group" size="18px" class="q-mr-xs" />
            Clientes
          </router-link>
          <q-icon name="mdi-chevron-right" size="18px" class="q-mx-xs text-grey-7" />
          <span class="text-weight-medium">{{ user?.nameClient }}</span>
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12">
        <!-- Dashboard principal -->
        <div class="dashboard-container">
          <!-- Tarjetas de estadísticas -->
          <div class="stats-cards">
            <q-card class="stat-card payment-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="secondary" text-color="white" size="56px">
                      <q-icon name="mdi-cash" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Total Pagos</div>
                    <div class="stat-value text-secondary">
                      {{ payments.length }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>

            <q-card class="stat-card orders-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="primary" text-color="white" size="56px">
                      <q-icon name="mdi-clipboard" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Total Pedidos</div>
                    <div class="stat-value text-primary">
                      {{ pedidos.length }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>

            <q-card class="stat-card debt-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="purple-9" text-color="white" size="56px">
                      <q-icon name="mdi-cash-plus" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Total Abono</div>
                    <div class="stat-value text-purple">
                      {{ moneyFormated(totalAbonos) }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>

            <q-card class="stat-card balance-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="negative" text-color="white" size="56px">
                      <q-icon name="mdi-cash-minus" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Total Deuda</div>
                    <div class="stat-value text-negative">
                      {{ moneyFormated(total_deuda) }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>

            <q-card class="stat-card balance-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="yellow-9" text-color="white" size="56px">
                      <q-icon name="mdi-finance" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Balance de compra</div>
                    <div class="stat-value text-orange">
                      {{ moneyFormated(totalAbonos - total_deuda) }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>

            <!-- <q-card class="stat-card average-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="indigo-9" text-color="white" size="56px">
                      <q-icon name="mdi-label-percent" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Promedio Compra</div>
                    <div class="stat-value text-indigo">
                      {{ moneyFormated(0) }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card> -->

            <q-card class="stat-card balance-card">
              <q-card-section class="q-pa-md">
                <div class="stat-content">
                  <div class="stat-icon">
                    <q-avatar color="positive" text-color="white" size="56px">
                      <q-icon name="mdi-cash" size="32px" />
                    </q-avatar>
                  </div>
                  <div class="stat-data">
                    <div class="stat-label">Saldo</div>
                    <div class="stat-value text-positive">
                      {{ moneyFormated(0) }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Información del cliente -->
          <div class="client-info-section">
            <Suspense>
              <template #default>
                <CardDataClient :client="user" @edit="editedClient"></CardDataClient>
              </template>
              <template #fallback>
                <q-card class="client-card-skeleton">
                  <q-card-section>
                    <div class="row items-center q-mb-md">
                      <div class="col-auto">
                        <q-skeleton type="QAvatar" size="64px" />
                      </div>
                      <div class="col q-ml-md">
                        <q-skeleton type="text" width="70%" class="q-mb-sm" />
                        <q-skeleton type="text" width="40%" />
                      </div>
                    </div>
                    <q-skeleton type="rect" height="100px" class="q-mb-md" />
                    <q-skeleton type="rect" height="50px" />
                  </q-card-section>
                </q-card>
              </template>
            </Suspense>
          </div>

          <!-- Direcciones del cliente -->
          <div class="address-section">
            <q-card class="address-card">
              <q-card-section>
                <div class="section-header">
                  <div class="section-title">
                    <q-icon name="mdi-map-marker" size="24px" class="q-mr-sm text-secondary" />
                    <span class="text-h6">Direcciones</span>
                  </div>
                  <q-btn v-if="!loading" round color="secondary" icon="mdi-plus" size="sm" @click="addAddress()">
                    <q-tooltip>Agregar Dirección</q-tooltip>
                  </q-btn>
                </div>

                <q-separator class="q-my-md" />

                <div v-if="loading" class="q-pa-md">
                  <div class="row q-col-gutter-md">
                    <div class="col-12 col-md-6" v-for="n in 2" :key="n">
                      <q-skeleton type="rect" height="80px" class="q-mb-md" />
                    </div>
                  </div>
                </div>

                <div v-else-if="address.length > 0" class="address-list">
                  <q-card v-for="item of address" :key="item.id" flat bordered class="address-item q-mb-sm">
                    <q-card-section class="q-pa-md">
                      <div class="row items-center">
                        <div class="col-auto">
                          <q-icon name="mdi-map-marker-account-outline" size="24px" color="secondary" />
                        </div>
                        <div class="col q-ml-sm">
                          <div class="text-subtitle1 text-weight-medium">
                            {{ item.state }} - {{ item.city }}
                          </div>
                          <div class="text-caption text-grey-8">
                            CP: {{ item.codigo_postal }}
                          </div>
                          <div class="text-caption text-grey-8" v-if="item.address">
                            {{ item.address }}
                          </div>
                        </div>
                      </div>
                    </q-card-section>
                  </q-card>
                </div>

                <div v-else class="text-center q-pa-lg text-grey-7">
                  <q-icon name="mdi-map-marker-off" size="48px" class="q-mb-md" />
                  <div>
                    Aun no hay direcciones registradas para este cliente.
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Pedidos del cliente -->
          <div class="orders-section">
            <Suspense>
              <template #default>
                <section-orders :orders="pedidos"></section-orders>
              </template>
              <template #fallback>
                <q-card class="orders-card-skeleton">
                  <q-card-section>
                    <div class="section-header q-mb-md">
                      <div class="section-title">
                        <q-icon name="mdi-clipboard-list" size="24px" class="q-mr-sm text-primary" />
                        <span class="text-h6">Pedidos</span>
                      </div>
                    </div>
                    <tableSkeletonLoader></tableSkeletonLoader>
                  </q-card-section>
                </q-card>
              </template>
            </Suspense>
          </div>

          <!-- Pagos del cliente -->
          <div class="payments-section">
            <section-payments :pagos="payments"></section-payments>
          </div>

          <!-- Fletes del cliente -->
          <div class="shipping-section">
            <q-card class="shipping-card">
              <q-card-section>
                <div class="section-header">
                  <div class="section-title">
                    <q-icon name="mdi-truck" size="24px" class="q-mr-sm text-grey-8" />
                    <span class="text-h6">Fletes</span>
                  </div>
                </div>
                <q-separator class="q-my-md" />
                <div class="text-center q-pa-lg text-grey-7">
                  <q-icon name="mdi-truck-outline" size="48px" class="q-mb-md" />
                  <div>No hay información de fletes disponible</div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useRoute } from "vue-router";
import { computed, onMounted, reactive, ref, defineAsyncComponent } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//filters
//import { dateFormate } from "../filterDate";
import { moneyFormated } from "src/filterMoney";

//import components
import sectionOrders from "src/components/Clients/sectionOrders.vue";
import sectionPayments from "src/components/Clients/sectionPayments.vue";
import modalAddAddress from "src/components/address/modalAddAddress.vue";
import modalClient from "src/components/Clients/modalClient.vue";

//import skeletons components
import tableSkeletonLoader from "src/components/skeleton/tableSkeletonLoader.vue";

//import components dinamicos
const CardDataClient = defineAsyncComponent(() =>
  import("src/components/Clients/cardDataClient.vue")
);

const route = useRoute();

const clientesListPath = computed(() => {
  const role = route.path.split("/")[1];
  return `/${role}/clientes`;
});

onMounted(async () => {
  try {
    await Promise.all([
      fetchUser(route.params.id),
      getAllAddressClient(route.params.id),
      getAllorders(route.params.id),
      getAllPayments(route.params.id),
      getTotalAbono(route.params.id),
      getTotalDeuda(route.params.id),
    ]);
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  } finally {
    loading.value = false;
  }
});

const loading = ref(true);
let user = ref();
const fetchUser = async (id) => {
  try {
    const response = await api.get(`convertidora/client/${id}`);
    if (response.status == 200 || response.status == 201) {
      user.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let address = ref([]);
//get all address client
const getAllAddressClient = async (id) => {
  try {
    const response = await api.get(`convertidora/addressClient/${id}`);
    if (response.status == 200) {
      address.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};
let pedidos = ref([]);
//get all orders client
const getAllorders = async (id) => {
  try {
    const response = await api.get(`convertidora/orders/client/${id}`);
    if (response.status == 200) {
      pedidos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let payments = ref([]);
//get all payments to client
const getAllPayments = async (id) => {
  try {
    const response = await api.get(`convertidora/incomeDetails/${id}/client`);
    if (response.status == 200) {
      payments.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_create = ref(false);
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add"
    ? "Agregar Direccion a Cliente"
    : "Editar la Dirección";
});
const modelAddress = reactive({
  client_id: null,
  state: "",
  city: "",
  codigo_postal: "",
  address: "",
  reference: "",
  phone: "",
  status: 1,
});

const addAddress = () => {
  modelAddress.client_id = parseInt(route.params.id);
  accion.value = "add";
  modal_create.value = true;
};

const saveAddress = async () => {
  try {
    const response = await api.post(`convertidora/address`, modelAddress);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllAddressClient(route.params.id);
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
  accion.value = "";
  (modelAddress.client_id = null), (modelAddress.state = "");
  modelAddress.city = "";
  modelAddress.codigo_postal = "";
  modelAddress.address = "";
  modelAddress.reference = "";
  modelAddress.phone = "";
  modal_create.value = false;
};

//edit client
const modal_client = ref(false);
let modelClient = reactive({
  nameClient: "",
  email: "",
  phone: "",
  status: 1,
  rfc: "",
});
const tituloCliente = ref("Editar Cliente");
const accionForm = ref("edit");

const editedClient = (item) => {
  modelClient.nameClient = item.nameClient;
  modelClient.email = item.email;
  modelClient.phone = item.phone;
  modelClient.rfc = item.rfc;
  modelClient.bussinesName = item.bussinesName;
  modal_client.value = true;
};

const updatedClient = async () => {
  try {
    const response = await api.put(
      `convertidora/clients/${route.params.id}`,
      modelClient
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      fetchUser(route.params.id);
      closeModalClient();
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

let totalAbonos = ref([])
const getTotalAbono = async (id) => {
  try {
    const response = await api.get(`convertidora/incomeDetails/${id}/clientTotal`);
    if (response.status == 200 || response.status == 201) {
      totalAbonos.value = response.data.total;
    }
  } catch (e) {
    console.log(e);
  }
};

let total_deuda = ref([])
const getTotalDeuda = async (id) => {
  try {
    const response = await api.get(`convertidora/client/${id}/amountOrders`);
    if (response.status == 200 || response.status == 201) {
      total_deuda.value = response.data.total_pagado;
    }
  } catch (e) {
    console.log(e);
  }
};

const closeModalClient = () => {
  modelClient.nameClient = "";
  modelClient.email = "";
  modelClient.phone = "";
  modelClient.rfc = "";
  modelClient.bussinesName = "";
  modal_client.value = false;
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$card-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
$transition-speed: 0.3s;

.client-detail-page {
  background-color: #f5f7fa;
  min-height: 100vh;

  .breadcrumb {
    display: flex;
    align-items: center;
    padding: 12px 0;
    font-size: 16px;

    a {
      text-decoration: none;
      display: flex;
      align-items: center;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .dashboard-container {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 16px;

    // Tarjetas de estadísticas
    .stats-cards {
      grid-column: span 12;
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 8px;

      .stat-card {
        flex: 1 1 calc(16.666% - 16px);
        min-width: 200px;
        border-radius: $card-border-radius;
        box-shadow: $card-shadow;
        transition: transform $transition-speed, box-shadow $transition-speed;

        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .stat-content {
          display: flex;
          align-items: center;

          .stat-icon {
            margin-right: 16px;
          }

          .stat-data {
            .stat-label {
              font-size: 14px;
              color: $grey-7;
              margin-bottom: 4px;
            }

            .stat-value {
              font-size: 24px;
              font-weight: 600;
            }
          }
        }
      }
    }

    // Primera columna: Información del cliente y direcciones
    .client-info-section {
      grid-column: span 3;
      grid-row: 2;

      .client-card-skeleton {
        height: 100%;
        border-radius: $card-border-radius;
        box-shadow: $card-shadow;
      }
    }

    .address-section {
      grid-column: span 3;
      grid-row: 3;

      .address-card {
        height: 100%;
        border-radius: $card-border-radius;
        box-shadow: $card-shadow;

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .section-title {
            display: flex;
            align-items: center;
          }
        }

        .address-list {
          max-height: 300px;
          overflow-y: auto;
          padding-right: 8px;

          &::-webkit-scrollbar {
            width: 6px;
          }

          &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }

          &::-webkit-scrollbar-thumb {
            background: #d0d0d0;
            border-radius: 10px;
          }

          .address-item {
            border-radius: 8px;
            transition: transform $transition-speed,
              box-shadow $transition-speed;

            &:hover {
              transform: translateY(-2px);
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
          }
        }
      }
    }

    // Segunda columna: Pedidos del cliente
    .orders-section {
      grid-column: 4 / span 3;
      grid-row: 2 / span 2;

      .orders-card-skeleton {
        height: 100%;
        border-radius: $card-border-radius;
        box-shadow: $card-shadow;
      }
    }

    // Tercera columna: Pagos del cliente
    .payments-section {
      grid-column: 7 / span 3;
      grid-row: 2 / span 2;
    }

    // Cuarta columna: Fletes del cliente
    .shipping-section {
      grid-column: 10 / span 3;
      grid-row: 2 / span 2;

      .shipping-card {
        height: 100%;
        border-radius: $card-border-radius;
        box-shadow: $card-shadow;

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .section-title {
            display: flex;
            align-items: center;
          }
        }
      }
    }
  }
}

// Responsive adjustments
@media (max-width: 1200px) {
  .client-detail-page {
    .dashboard-container {
      .client-info-section {
        grid-column: span 6;
      }

      .address-section {
        grid-column: span 6;
      }

      .orders-section {
        grid-column: span 6;
        grid-row: 3;
      }

      .payments-section {
        grid-column: span 6;
        grid-row: 3;
      }

      .shipping-section {
        grid-column: span 12;
        grid-row: 4;
      }
    }
  }
}

@media (max-width: 768px) {
  .client-detail-page {
    .dashboard-container {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .stats-cards {
        .stat-card {
          min-width: calc(50% - 16px);
        }
      }
    }
  }
}
</style>
