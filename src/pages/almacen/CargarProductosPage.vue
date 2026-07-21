<template>
  <modal-cargar-producto :productos="materiaPrima" :empaques="brands" :modal="modal_carga_productos"
    :datos="modelCargaProduct" :prueba="attempts" :peso="pesoTotal" :carrito="cart" @close="closeModal"
    @buscar="buscarPeso" @save="cargarProductos"></modal-cargar-producto>

  <q-page padding class="bg-grey-2">
    <div class="row q-col-gutter-md">
      <!-- Header con título y botón de escaneo -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon name="mdi-dolly" size="32px" class="q-mr-sm" />
                Gestión de Carritos
              </div>
              <q-btn label="ESCANEAR CARRITO" icon-right="mdi-barcode-scan" color="secondary" class="scan-btn"
                @click="activeEscanner()"></q-btn>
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
              Carritos Disponibles
            </div>

            <div v-if="carritos.length === 0" class="empty-state">
              <q-icon name="mdi-cart-off" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay carritos disponibles
              </div>
            </div>

            <div v-else class="container-carts">
              <div v-for="(cart, index) of carritos" :key="index" class="cart-item"
                :class="{ 'cart-item-empty': !cart.production_line_id }" @click="addProduct(cart)">
                <div class="cart-icon">
                  <div class="cart-icon-circle">
                    <q-icon name="mdi-dolly" size="28px" />
                  </div>
                </div>

                <div class="cart-content">
                  <div class="cart-status">
                    <q-badge v-if="cart.status === 1" :color="cart.production_line_id ? 'positive' : 'grey'"
                      :label="cart.production_line_id ? 'Activo' : 'Vacío'" />
                    <q-badge v-else color="negative" label="Inactivo"></q-badge>
                  </div>

                  <div class="cart-name">
                    {{ cart.cod_cart }}
                  </div>

                  <div class="cart-details">
                    <div class="cart-detail-item">
                      <q-icon name="mdi-tag" size="18px" class="q-mr-xs" />
                      {{
                        cart.production_line_id
                          ? "Asignado"
                          : "Sin asignar"
                      }}
                    </div>
                    {{ cart.quantity }}
                    <div class="cart-detail-item">
                      <q-icon name="mdi-counter" size="18px" class="q-mr-xs" />
                      {{ cart.attempts || 0 }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de escáner -->
      <div class="col-12">
        <div class="scanner-container" v-if="scanerAct">
          <q-card class="scanner-card">
            <q-card-section class="column items-center">
              <div class="text-h6 text-secondary q-mb-md">
                <q-icon name="mdi-barcode-scan" size="24px" class="q-mr-sm" />
                Escáner de Código de Barras
              </div>

              <img src="../../assets/barcode-scan.gif" alt="Escáner" width="250" class="scanner-animation" />

              <p class="text-subtitle1 text-secondary q-mt-md">
                Escanee el código de barras del carrito
              </p>

              <q-btn color="negative" class="q-mt-lg cancel-scan-btn" icon="mdi-close-circle" label="Cancelar Escaneo"
                @click="cancelScanning" />
            </q-card-section>
          </q-card>
        </div>

        <input type="text" id="scanner" class="hidden-scanner-input" v-model="codigo" @keypress.enter="escaneado()" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { ref, onMounted, reactive, computed } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

import { useCargoCartStore } from "src/stores/cargo-cart-store";
const cargoCart = useCargoCartStore();

const { carritos } = storeToRefs(cargoCart);

//import compponents
import itemCart from "src/components/carritos/itemCart.vue";
import modalCargarProducto from "src/components/Productos/modalCargarProducto.vue";

onMounted(async () => {
  try {
    await Promise.all([cargoCart.connect(), cargoCart.getAllCarts(), getAllProducts(), getAllBrands()]);
  } catch (e) {
    console.log(e);
  } finally {
    console.log("cargado");
  }
});

// let carritos = ref([]);
// const getAllCarritos = async () => {
//   try {
//     const response = await api.get(`convertidora/carts`);
//     if (response.status == 200 || response.status == 201) {
//       carritos.value = response.data;
//     }
//   } catch (e) {
//     console.log(e);
//   }
// };

let materiaPrima = ref([]);
const getAllProducts = async () => {
  try {
    const response = await api.get(`convertidora/products`);
    if (response.status == 200 || response.status == 201) {
      materiaPrima.value = response.data.map((item) => {
        item.fullName = `${item.code}-${item.name} -${item.name_color}`;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

let brands = ref([]);
const getAllBrands = async () => {
  try {
    const response = await api.get(`convertidora/brands`);
    if (response.status == 200) {
      brands.value = response.data.map((item) => {
        item.estado = item.status === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_carga_productos = ref(false);
const attempts = ref(0);
let modelCargaProduct = reactive({
  cart_id: null,
  production_id: null,
  packaging_id: null,
  product_id: null,
  cantidad: 0,
  peso: 0,
});

const pesoProduct = ref(0);
const buscarPeso = (id) => {
  pesoProduct.value = materiaPrima.value.find((prod) => prod.id === id).peso;
};

const pesoTotal = computed(() => {
  return pesoProduct.value * modelCargaProduct.cantidad;
});

const scanerAct = ref(false);
const activeEscanner = () => {
  scanerAct.value = true;
  let scan = document.getElementById("scanner");
  scan.focus();
};

const cancelScanning = () => {
  scanerAct.value = false;
  codigo.value = "";
};

const cart = ref("");
const addProduct = (item) => {
  if (item.production_line_id) {
    attempts.value = item.attempts;
    cart.value = item.cod_cart;
    codigo.value = `${item.cargo_cart_id}-${item.cod_cart}`;
    modelCargaProduct.cart_id = item.cargo_cart_id;
    modelCargaProduct.production_id = item.production_line_id;
    modal_carga_productos.value = true;
  } else {
    if (item.status === 0) {
      notification.setActiveNotification(
        "warning",
        "mdi-alert-circle",
        "Este carrito está inactivo"
      );
    } else {
      notification.setActiveNotification(
        "warning",
        "mdi-alert-circle",
        "Este carrito está vacío"
      );
    }
  }
};

const cargarProductos = async () => {
  try {
    modelCargaProduct.cantidad = parseInt(modelCargaProduct.cantidad);
    modelCargaProduct.peso = pesoTotal.value;
    const response = await api.post(
      `convertidora/cargarProductos`,
      modelCargaProduct
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      cargoCart.getAllCarts();
      closeModal();
      console.log(response.data);
    }
  } catch (e) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response
    );
    console.log(e.response);
  } finally {
    closeModal();
  }
};

const codigo = ref("");
const escaneado = async () => {
  try {
    const id = codigo.value.split("-")[0];
    const response = await api.get(`convertidora/carts/${id}`);
    if (response.status == 200 || response.status == 201) {
      if (response.data.status === 0) {
        notification.setActiveNotification(
          "warning",
          "mdi-alert-circle",
          "Este Carrito está inactivo"
        );
      } else if (response.data.tranferred === null) {
        notification.setActiveNotification(
          "warning",
          "mdi-alert-circle",
          "El carrito está vacío"
        );
      } else {
        addProduct(response.data);
      }
      console.log(response.data);
    }
  } catch (e) {
    console.log(e);
  }
};

const closeModal = () => {
  modelCargaProduct.cart_id = null;
  modelCargaProduct.production_id = null;
  modelCargaProduct.packaging_id = null;
  modelCargaProduct.product_id = null;
  modelCargaProduct.cantidad = 0;
  modelCargaProduct.peso = 0;
  pesoProduct.value = 0;
  codigo.value = "";
  attempts.value = 0;
  modal_carga_productos.value = false;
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

  .scan-btn {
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
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.cart-item {
  width: 280px;
  height: 120px;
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

  &-empty {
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

    .cart-name {
      position: absolute;
      top: 45px;
      left: 12px;
      font-weight: 700;
      font-size: 18px;
      color: $primary;
    }

    .cart-details {
      position: absolute;
      bottom: 12px;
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
  }
}

// Sección de escáner
.scanner-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 20px;

  .scanner-card {
    width: 500px;
    max-width: 90%;
    border-radius: $card-border-radius;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);

    .scanner-animation {
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .cancel-scan-btn {
      min-width: 200px;
      height: 46px;
      font-weight: 500;
      border-radius: 23px;
    }
  }
}

.hidden-scanner-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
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

  .scanner-container .scanner-card {
    width: 100%;
  }
}
</style>
