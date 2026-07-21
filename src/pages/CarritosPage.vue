<template>
  <q-page padding class="bg-grey-2">
    <modal-create-cart :modal="modal_cart" :datos="modelCarrito" :data="dataCart" :accion="action" :id="idCart"
      @close="closeModal" @save="saveCart"></modal-create-cart>

    <modal-change-status-cart :modal="modal_change_status" :cart="selectedCart" :loading="loadingStatus"
      @close="closeModalChangeStatus" @confirm="confirmChangeStatus" />

    <div class="row q-col-gutter-md">
      <!-- Header con título y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon name="mdi-dolly" size="32px" class="q-mr-sm" />
                Gestión de Carritos
                <q-chip icon="mdi-dolly" text-color="white" color="secondary" class="q-ml-sm">
                  {{ carritos.length }}
                </q-chip>
              </div>
              <q-btn label="Crear Carrito" icon-right="mdi-plus-circle" color="secondary" class="create-btn"
                @click="createCart()"></q-btn>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de carritos -->
      <div class="col-12">
        <q-card class="carts-container-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-cart" size="24px" class="q-mr-sm text-secondary" />
              Carritos Creados
            </div>

            <div v-if="carritos.length === 0" class="empty-state">
              <q-icon name="mdi-cart-off" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay carritos disponibles
              </div>
            </div>

            <div v-else class="container-carts">
              <div v-for="(cart, index) of carritos" :key="index" class="cart-item"
                :class="{ 'cart-item-inactive': cart.status === 0 }">
                <div class="cart-icon">
                  <div class="cart-icon-circle">
                    <q-icon name="mdi-dolly" size="28px" />
                  </div>
                </div>

                <div class="cart-content">
                  <div class="cart-status">
                    <q-badge :color="cart.status === 1 ? 'positive' : 'negative'"
                      :label="cart.status === 1 ? 'Activo' : 'Inactivo'" />
                  </div>

                  <div class="cart-name">
                    {{ cart.cod_cart }}
                  </div>

                  <div class="cart-details">
                    <div class="cart-detail-item">
                      <q-icon name="mdi-calendar" size="18px" class="q-mr-xs" />
                      {{ formatDate(cart.created_at) }}
                    </div>
                    <div class="cart-detail-item">
                      <q-icon name="mdi-information-outline" size="18px" class="q-mr-xs" />
                      {{ cart.production_line_id ? "Asignado" : "Sin asignar" }}
                    </div>
                  </div>
                  <div class="card-actions">
                    <q-btn flat round color="warning" icon="mdi-pencil" size="sm" @click="editCart(cart)"></q-btn>
                    <q-btn flat round color="primary" icon="mdi-eye" size="sm" @click="viewCart(cart)"></q-btn>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>

        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";
// import Vue3Barcode from "vue3-barcode";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalCreateCart from "src/components/carritos/modalCreateCart.vue";
import modalChangeStatusCart from "src/components/carritos/modalChangeStatusCart.vue";
import itemCart from "src/components/carritos/itemCart.vue";

onMounted(() => {
  getAllCarritos();
});

let carritos = ref([]);
const getAllCarritos = async () => {
  try {
    const response = await api.get(`convertidora/carts`);
    if (response.status == 200 || response.status == 201) {
      carritos.value = response.data.map((item) => {
        item.estatus = item.estatus === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const action = ref("");
const modal_cart = ref(false);
let modelCarrito = reactive({
  codigo: "",
  status: true,
});

// Nuevas variables para el modal de cambio de status
const modal_change_status = ref(false);
const selectedCart = ref({});
const loadingStatus = ref(false);

const createCart = () => {
  action.value = "add";
  modelCarrito.codigo = makeid(10);
  modal_cart.value = true;
};

//create
const saveCart = async (status) => {
  try {
    modelCarrito.status = modelCarrito.status ? 1 : 0;
    const response = await api.post(`convertidora/carts`, modelCarrito);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllCarritos();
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

const idCart = ref(null);
const dataCart = ref({});
const viewCart = (item) => {
  dataCart.value = { ...item };
  idCart.value = item.cargo_cart_id;
  action.value = "view";
  modelCarrito.codigo = item.cod_cart;
  modelCarrito.status = item.status === 1 ? true : false;
  modal_cart.value = true;
};

const closeModal = () => {
  action.value = "";
  modelCarrito.codigo = "";
  modelCarrito.status = true;
  modal_cart.value = false;
};

function makeid(length) {
  var result = "";
  var characters =
    "0123456789";
  var charactersLength = characters.length;
  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

// Función para formatear fechas
function formatDate(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Función editCart actualizada para abrir el modal de cambio de status
const editCart = (cart) => {
  selectedCart.value = { ...cart };
  modal_change_status.value = true;
};

// Nuevas funciones para el modal de cambio de status
const closeModalChangeStatus = () => {
  modal_change_status.value = false;
  selectedCart.value = {};
};

const confirmChangeStatus = async () => {
  try {
    loadingStatus.value = true;
    const newStatus = selectedCart.value.status === 1 ? 0 : 1;

    const response = await api.put(`convertidora/carts/${selectedCart.value.cargo_cart_id}`, {
      status: newStatus
    });

    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        `Carrito ${newStatus === 1 ? 'activado' : 'desactivado'} correctamente`
      );

      // Actualizar la lista de carritos
      getAllCarritos();
      closeModalChangeStatus();
    }
  } catch (error) {
    console.error('Error al cambiar status:', error);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      error.response?.data?.message || "Error al cambiar el estado del carrito"
    );
  } finally {
    loadingStatus.value = false;
  }
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos generales
.header-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .create-btn {
    height: 46px;
    font-weight: 500;
    border-radius: 23px;
    padding: 0 20px;
  }
}

// Contenedor de carritos
.carts-container-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
  }
}

.container-carts {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.cart-item {
  width: 280px;
  height: 140px;
  background-color: #fff;
  display: flex;
  border-radius: $card-border-radius;
  cursor: pointer;
  transition: all $transition-speed;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  overflow: hidden;
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(-4px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  &-inactive {
    opacity: 0.7;

    &:hover {
      opacity: 0.9;
    }
  }

  .cart-icon {
    width: 30%;
    height: 100%;
    display: grid;
    place-items: center;
    background: #a4c7e0;

    .cart-icon-circle {
      width: 60px;
      height: 60px;
      background: #0967AB;
      background: linear-gradient(90deg, rgba(9, 103, 171, 1) 0%, rgba(64, 154, 218, 1) 50%);
      display: grid;
      place-items: center;
      color: #fff;
      border-radius: 50%;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
  }

  .cart-content {
    width: 70%;
    height: 100%;
    position: relative;
    padding: 12px;

    .cart-status {
      position: absolute;
      right: 12px;
      top: 12px;

      .q-badge {
        font-size: 12px;
        padding: 4px 8px;
      }
    }

    .toggle {
      position: absolute;
      right: 10px;
      top: 10px;
    }

    .cart-name {
      position: absolute;
      top: 40px;
      left: 12px;
      font-weight: 700;
      font-size: 18px;
      color: $secondary;
    }

    .cart-details {
      position: absolute;
      bottom: 40px;
      left: 12px;
      width: calc(100% - 24px);
      display: flex;
      justify-content: space-between;

      .cart-detail-item {
        display: flex;
        align-items: center;
        font-size: 14px;
        color: $grey-7;
      }
    }

    .card-actions {
      position: absolute;
      right: 12px;
      bottom: 5px;
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-carts {
    justify-content: center;
  }

  .cart-item {
    width: 100%;
    max-width: 320px;
  }
}
</style>
