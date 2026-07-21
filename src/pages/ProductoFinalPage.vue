<template>
  <q-page padding class="bg-grey-2">
    <modal-registro-producto :modal="modal_register" :datos="modelProductoFinal" :LineProduction="productionLines"
      :producto="productSelected" :brands="marcas" :peso="pesoTotal" :status="statusScanner" :codigoCart="codigoScanner"
      :errorCart="error" :msjAlert="msj" @close="closeModal" @add="addNumber" @delete="deleteLast"
      @active="activeScanner" @setScanner="escaneado" @activeScanner="scannerActive" @cancelScanning="cancelScanning"
      @save="confirmEnvio"></modal-registro-producto>

    <modal-confirm :modal="modal_confirm" :datos="modelProductoFinal" :producto="productSelected" :paquete="marca"
      @close="cancelConfirm" @save="enviarProducto"></modal-confirm>

    <div class="row q-col-gutter-md">
      <!-- Encabezado -->
      <div class="col-6">
        <q-card class="no-shadow bg-transparent">
          <q-card-section>
            <div class="text-h5 text-weight-bold text-secondary">
              <q-icon name="mdi-package-variant" size="32px" class="q-mr-sm" />
              Registro de Producto Final
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Estadísticas por línea de producción -->
      <div class="col-12">
        <q-card class="stats-card q-mt-md">
          <q-card-section>
            <div class="row q-col-gutter-md">
              <!-- Total General -->
              <div class="col-12 col-md-3">
                <div class="stat-item">
                  <div class="stat-header">
                    <q-icon name="mdi-chart-box" size="24px" color="primary" />
                    <span class="text-subtitle2 text-grey-7 q-ml-sm">Total Productos Hoy</span>
                  </div>
                  <div class="text-h4 text-primary text-weight-bold q-mt-sm">
                    {{ getTotalProductosHoy() }}
                  </div>
                  <div class="text-caption text-grey-6">unidades producidas</div>
                </div>
              </div>

              <!-- SER300 -->
              <div class="col-12 col-md-3">
                <div class="stat-item product-stat">
                  <div class="stat-header">
                    <q-chip color="secondary" text-color="white" icon="mdi-barcode" size="sm">
                      SER300
                    </q-chip>
                  </div>
                  <div class="text-h5 text-secondary text-weight-bold q-mt-sm">
                    {{ getTotalProduct300 }}
                  </div>
                  <div class="text-caption text-grey-6">piezas</div>
                </div>
              </div>

              <!-- SER600 -->
              <div class="col-12 col-md-3">
                <div class="stat-item product-stat">
                  <div class="stat-header">
                    <q-chip color="orange" text-color="white" icon="mdi-barcode" size="sm">
                      SER600
                    </q-chip>
                  </div>
                  <div class="text-h5 text-orange text-weight-bold q-mt-sm">
                    {{ getTotalProduct600 }}
                  </div>
                  <div class="text-caption text-grey-6">piezas</div>
                </div>
              </div>

              <!-- SER1000 -->
              <div class="col-12 col-md-3">
                <div class="stat-item text-center">
                  <div class="stat-header justify-center">
                    <q-icon name="mdi-clipboard-list" size="20px" color="info" />
                    <span class="text-subtitle2 text-grey-7 q-ml-sm">Registros de Hoy</span>
                  </div>
                  <div class="text-h5 text-info text-weight-bold q-mt-sm">
                    {{ getTodayRecords() }}
                  </div>
                  <div class="text-caption text-grey-6">registros totales</div>
                </div>
              </div>
            </div>

            <q-separator class="q-my-md" />

            <!-- Estadísticas por línea de producción -->
            <div class="row">
              <div class="col-12">
                <div class="text-h6 q-mb-md text-secondary">
                  <q-icon name="mdi-chart-line" class="q-mr-xs" />
                  Producción por Línea - Hoy
                </div>

                <div class="row q-col-gutter-md">
                  <div v-for="line in productionLinesStats" :key="line.id" class="col-12 col-md-6 col-lg-4">
                    <q-card class="line-stats-card" :class="`bg-${getLineColor(line.id)}`">
                      <q-card-section class="text-white">
                        <div class="text-subtitle1 text-weight-bold">
                          {{ line.name }}
                        </div>
                        <div class="row q-mt-sm">
                          <div class="col-6">
                            <div class="text-caption">Total Productos</div>
                            <div class="text-h5 text-weight-bold">
                              {{ line.totalProductos }}
                            </div>
                          </div>
                          <div class="col-6">
                            <div class="text-caption">Registros Hoy</div>
                            <div class="text-h5 text-weight-bold">
                              {{ line.registrosHoy }}
                            </div>
                          </div>
                        </div>
                        <div class="text-caption q-mt-sm">
                          Peso total: {{ line.pesoTotal.toFixed(2) }} kg
                        </div>
                      </q-card-section>
                    </q-card>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Contenedor principal -->
      <div class="col-12 col-md-6">
        <q-card class="product-container">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-view-grid" class="q-mr-xs" />
              Productos Disponibles
            </div>

            <div class="search-container q-mb-md">
              <q-input outlined dense placeholder="Buscar producto..." class="product-search" bg-color="white">
                <template v-slot:prepend>
                  <q-icon name="search" />
                </template>
              </q-input>
            </div>

            <div class="container-materia">
              <div class="item-materia" v-for="(item, index) of productsStore.productos" :key="index"
                @click="selectedMateria(item)">
                <div class="icon">
                  <img src="../assets/icon-servilleta-white.svg" alt="" />
                </div>
                <p class="product-code">{{ item.code }}</p>
                <p class="product-name">{{ item.name_color }}</p>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Panel lateral -->
      <div class="col-12 col-md-6">
        <q-card class="history-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-history" class="q-mr-xs" />
              {{ $t("product_history") }}
            </div>
            <table-history-temporal :historial="historialCarga"></table-history-temporal>
          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

import { useProductsStore } from "src/stores/products-store";
const productsStore = useProductsStore();

//import components
import modalRegistroProducto from "src/components/Productos/modalRegistroProducto.vue";
import modalConfirm from "src/components/Productos/modalConfirm.vue";
import tableHistoryTemporal from "src/components/Productos/tableHistoryTemporal.vue";

onMounted(async () => {
  try {
    await Promise.all([
      productsStore.connect(),
      getAllProductionLines(),
      getAllMarcas(),
      getAllHistorial(),
    ]);
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
});

//datos materia prima
// let materiaPrima = ref([]);
// const getAllProducts = async () => {
//   try {
//     const response = await api.get(`convertidora/products`);
//     if (response.status == 200 || response.status == 201) {
//       materiaPrima.value = response.data;
//     }
//   } catch (e) {
//     console.log(e);
//   }
// };

//datos historial de carga
let historialCarga = ref([]);
const getAllHistorial = async () => {
  try {
    const response = await api.get(`convertidora/temporaryStorage`);
    if (response.status == 200) {
      historialCarga.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

//obtener las lineas de produccion
let productionLines = ref([]);
const getAllProductionLines = async () => {
  try {
    const response = await api.get(`convertidora/productionLinesActives`);
    if (response.status == 200) {
      productionLines.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

//optener marcas o colores para productos
let marcas = ref([]);
const getAllMarcas = async () => {
  try {
    const response = await api.get(`convertidora/brandsActives`);
    if (response.status == 200) {
      marcas.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

//data para seleccionar producto
const modal_register = ref(false);
let productSelected = reactive({});
const selectedMateria = (item) => {
  productSelected = { ...item };
  modal_register.value = true;
};

let modelProductoFinal = reactive({
  cargo_cart_id: null,
  production_line_id: null,
  packagings_id: null,
  quantity: "",
  product_id: null,
  peso: 0,
});

const pesoTotal = computed(() => {
  if (modelProductoFinal.quantity != "") {
    return productSelected?.peso * parseFloat(modelProductoFinal.quantity);
  } else {
    return 0;
  }
});

const addNumber = (num) => {
  let bult = num.toString();
  modelProductoFinal.quantity += bult;
};

// Borrar última cifra
const deleteLast = () => {
  modelProductoFinal.quantity = modelProductoFinal.quantity.slice(0, -1);
};

const closeModal = () => {
  modelProductoFinal.production_line_id = null;
  modelProductoFinal.packagings_id = null;
  modelProductoFinal.quantity = "";
  modelProductoFinal.peso = 0;
  modelProductoFinal.product_id = null;
  productSelected = {};
  codigoScanner.value = "";
  statusScanner.value = "";
  modal_register.value = false;
};

const modal_confirm = ref(false);
let marca = ref({});


const confirmEnvio = () => {

  if (modelProductoFinal.quantity == "") {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Debes ingresar la cantidad"
    );
    return;
  }

  if (modelProductoFinal.cargo_cart_id == null) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Selecciona un carrito de carga"
    );
    return;
  }

  marca.value = marcas.value.find(
    (marca) => marca.id === modelProductoFinal.packagings_id
  );

  modal_confirm.value = true;
};

const cancelConfirm = () => {
  modal_confirm.value = false;
};

const statusScanner = ref("");
const codigoScanner = ref("");
const error = ref(false);
const msj = ref("");

const scannerActive = () => (statusScanner.value = "escaneando");

const cancelScanning = () => {
  statusScanner.value = "";
  codigoScanner.value = "";
};

const escaneado = async (codigo) => {
  console.log(codigo);
  try {
    // Extraer los últimos 2 dígitos del código de 12 dígitos

    const response = await api.get(`convertidora/cartActive/${codigo}`);
    if (response.status == 200 || response.status == 201) {
      if (response.data.activeCart) {
        statusScanner.value = "";
        notification.setActiveNotification(
          "warning",
          "mdi-alert",
          response.data.message
        );
      } else {
        codigoScanner.value = codigo;
        statusScanner.value = "escaneado";
        error.value = false;
        modelProductoFinal.cargo_cart_id = response.data.cart_id;
      }
    }
  } catch (e) {
    console.log(e);
  }
};

const enviarProducto = async () => {
  try {


    modelProductoFinal.peso = pesoTotal.value;
    modelProductoFinal.quantity = parseInt(modelProductoFinal.quantity);
    modelProductoFinal.product_id = productSelected.id;

    const response = await api.post(
      `convertidora/temporaryStorage`,
      modelProductoFinal
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllHistorial();
      cancelConfirm();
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
const getTotalProduct300 = computed(() => {
  const today = new Date().toISOString().split("T")[0];

  const filteredRecords = historialCarga.value.filter((record) => {
    if (!record.created_at) {
      console.log('Registro sin created_at:', record);
      return false;
    }

    const recordDate = new Date(record.created_at).toISOString().split("T")[0];

    return (recordDate === today && record.code == 'SER300');
  })

  return filteredRecords.reduce((sum, record) => sum + (parseFloat(record.quantity) || 0), 0);
});

const getTotalProduct600 = computed(() => {
  const today = new Date().toISOString().split("T")[0];

  const filteredRecords = historialCarga.value.filter((record) => {
    if (!record.created_at) {
      console.log('Registro sin created_at:', record);
      return false;
    }

    const recordDate = new Date(record.created_at).toISOString().split("T")[0];

    return (recordDate === today && record.code == 'SER600');
  })

  return filteredRecords.reduce((sum, record) => sum + (parseFloat(record.quantity) || 0), 0);
});

// Función para obtener registros de hoy
const getTodayRecords = () => {
  const today = new Date().toISOString().split("T")[0];
  return historialCarga.value.filter((record) => {
    if (!record.created_at) return false;
    const recordDate = new Date(record.created_at).toISOString().split("T")[0];
    return recordDate === today;
  }).length;
};

// Estadísticas por línea de producción
const productionLinesStats = computed(() => {
  const today = new Date().toISOString().split("T")[0];

  return productionLines.value.map(line => {
    const lineRecords = historialCarga.value.filter(record => {
      if (!record.created_at || record.name_line_production !== line.name) return false;
      const recordDate = new Date(record.created_at).toISOString().split("T")[0];
      return recordDate === today;
    });

    const totalProductos = lineRecords.reduce((sum, record) =>
      sum + (parseFloat(record.quantity) || 0), 0
    );

    const pesoTotal = lineRecords.reduce((sum, record) =>
      sum + (parseFloat(record.peso) || 0), 0
    );

    return {
      id: line.id,
      name: line.name || line.name_line_production,
      totalProductos,
      registrosHoy: lineRecords.length,
      pesoTotal
    };
  });
});

// Función para obtener total de productos producidos hoy
const getTotalProductosHoy = () => {
  const today = new Date().toISOString().split("T")[0];
  return historialCarga.value
    .filter(record => {
      if (!record.created_at) return false;
      const recordDate = new Date(record.created_at).toISOString().split("T")[0];
      return recordDate === today;
    })
    .reduce((sum, record) => sum + (parseFloat(record.quantity) || 0), 0);
};

// Función para obtener colores diferentes para cada línea
const getLineColor = (lineId) => {
  const colors = ['primary', 'secondary', 'accent', 'positive', 'warning', 'info'];
  return colors[lineId % colors.length];
};
</script>

<style lang="scss" scoped>
.no-shadow {
  box-shadow: none;
}

.product-container,
.history-card,
.stats-card {
  border-radius: 8px;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  }
}

.search-container {
  width: 100%;
  max-width: 400px;
}

.container-materia {
  width: 100%;
  height: 500px;
  margin-top: 15px;
  padding: 12px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 15px;
  border-radius: 8px;
  background-color: #f5f5f5;
  overflow-y: auto;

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

  .item-materia {
    width: 140px;
    height: 150px;
    text-align: center;
    background-color: #fff;
    padding: 12px 8px;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }

    .icon {
      width: 80px;
      height: 80px;
      margin: auto;
      border-radius: 50%;
      background: #0967AB;
      background: linear-gradient(90deg, rgba(9, 103, 171, 1) 0%, rgba(64, 154, 218, 1) 50%);
      display: grid;
      place-items: center;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);

      img {
        width: 60px;
        height: 60px;
      }
    }

    .product-code {
      font-size: 16px;
      margin: 10px 0 2px;
      font-weight: 700;
      color: #333;
    }

    .product-name {
      font-size: 14px;
      margin: 0;
      color: #666;
      font-weight: 500;
    }
  }
}

@media (max-width: 768px) {
  .container-materia {
    height: 400px;

    .item-materia {
      width: calc(50% - 15px);
    }
  }
}

.line-stats-card {
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

.bg-primary {
  background: linear-gradient(135deg, #1976d2, #1565c0) !important;
}

.bg-secondary {
  background: linear-gradient(135deg, #9c27b0, #7b1fa2) !important;
}

.bg-accent {
  background: linear-gradient(135deg, #9c27b0, #7b1fa2) !important;
}

.bg-positive {
  background: linear-gradient(135deg, #4caf50, #388e3c) !important;
}

.bg-warning {
  background: linear-gradient(135deg, #ff9800, #f57c00) !important;
}

.bg-info {
  background: linear-gradient(135deg, #00bcd4, #0097a7) !important;
}

.stats-card {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);

  .stat-item {
    padding: 16px;
    border-radius: 8px;
    transition: all 0.3s ease;

    &.product-stat {
      background: linear-gradient(135deg, rgba(116, 187, 219, 0.05) 0%, rgba(1, 121, 111, 0.05) 100%);
      border: 1px solid rgba(116, 187, 219, 0.1);

      &:hover {
        background: linear-gradient(135deg, rgba(116, 187, 219, 0.1) 0%, rgba(1, 121, 111, 0.1) 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      }
    }

    .stat-header {
      display: flex;
      align-items: center;
      margin-bottom: 8px;

      &.justify-center {
        justify-content: center;
      }
    }
  }

  .q-separator {
    background-color: rgba(0, 0, 0, 0.08);
  }
}

// Modo oscuro
body.body--dark {
  .stats-card {
    background-color: #1e1e1e;
    border-color: rgba(255, 255, 255, 0.1);

    .stat-item {
      &.product-stat {
        background: linear-gradient(135deg, rgba(116, 187, 219, 0.1) 0%, rgba(1, 121, 111, 0.1) 100%);
        border-color: rgba(116, 187, 219, 0.2);
      }
    }

    .q-separator {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }
}
</style>
