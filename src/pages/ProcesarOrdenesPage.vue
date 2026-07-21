<template>
  <q-page padding class="procesar-ordenes-page">
    <modal-add-product-orden :modal="modal_add_product" :datos="modelOrder" :products="products" :brands="brands"
      :detallePedido="detalle_pedido" @close="closeModal" @save="addProductToOrder"></modal-add-product-orden>

    <modal-procesar-pedido :modal="modal_procesar_pedido" :datos="modelProcesar" :montoExcedido="montoExcedido"
      @close="closeModalProcesar" @procesar="procesarPedido"></modal-procesar-pedido>

    <!-- Encabezado con título y descripción -->
    <div class="row q-mb-md">
      <div class="col-12 col-md-6">
        <h5 class="text-h5 q-mt-none q-mb-sm text-weight-bold">
          <q-icon name="mdi-clipboard-check" color="secondary" size="32px" class="q-mr-sm" />
          Procesar Órdenes
        </h5>
        <p class="text-subtitle1 q-mt-none text-grey-8">
          Asigna precios y procesa órdenes para despacho
        </p>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12">
        <q-card class="order-selection-card">
          <q-card-section>
            <div class="row items-center">
              <div class="col-12 col-md-4">
                <q-select outlined :options="orders" option-value="id" :option-label="(item) => `${item.num_order} - ${item.nameClient}`
                  " emit-value map-options label="Selecciona Orden" v-model="orderSelect"
                  @update:model-value="getDetailPedido(orderSelect)">
                  <template v-slot:prepend>
                    <q-icon name="mdi-clipboard-list" color="secondary" size="24px" />
                  </template>
                  <template v-slot:label> Seleccionar Orden </template>
                  <template v-slot:no-option>
                    <q-item>
                      <q-item-section class="text-grey">
                        No hay órdenes disponibles
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>
              <div class="col-12 col-md-8 text-right q-mt-sm-md q-mt-md-none">
                <q-btn color="secondary" label="Agregar Producto" icon-right="mdi-plus-circle" class="q-px-md q-mt-sm"
                  @click="openAddProductModal()" :disable="!orderSelect">
                  <q-tooltip v-if="!orderSelect">
                    Seleccione una orden primero
                  </q-tooltip>
                </q-btn>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12">
        <q-card class="order-details-card q-px-md q-py-md text-center">
          <q-card-section class="q-pa-none">
            <q-table :rows="detalle_pedido" :columns="columns" row-key="name" :rows-per-page-options="[20, 40]"
              v-if="detalle_pedido.length > 0" flat bordered class="order-table">
              <template v-slot:top>
                <div class="q-pa-md row items-center justify-between full-width">
                  <div class="col-12 col-md-4 q-table__title flex items-center">
                    <q-icon name="mdi-tag" color="secondary" size="28px" class="q-mr-sm" />
                    <span class="text-subtitle1 text-weight-medium">Detalle del pedido</span>
                  </div>
                  <div class="col-12 col-md-8 text-right q-mt-sm-md q-mt-md-none">
                    <div class="row items-center justify-end">
                      <div v-if="!orderValidada && detalle_pedido.length > 0" class="alert-warning q-mr-md">
                        <q-icon name="mdi-alert-circle" color="amber" size="24px" class="q-mr-xs" />
                        Debe asignar precios a todos los productos para procesar
                        la orden
                      </div>
                      <q-btn color="secondary" label="Procesar Pedido" icon-right="mdi-check-circle" class="q-px-md"
                        @click="modal_procesar_pedido = true" :disable="!orderValidada">
                        <q-tooltip v-if="!orderValidada">
                          Asigne precios a todos los productos primero
                        </q-tooltip>
                      </q-btn>
                    </div>
                  </div>
                </div>
              </template>

              <template v-slot:body-cell-packaging_name="props">
                <q-td :props="props">
                  <div class="flex items-center">
                    <q-icon name="mdi-package-variant" size="20px" color="secondary" class="q-mr-xs" />
                    {{ props.value }}
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-code="props">
                <q-td :props="props">
                  <div class="flex items-center">
                    <q-icon name="mdi-barcode" size="20px" color="secondary" class="q-mr-xs" />
                    {{ props.value }}
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-product_name="props">
                <q-td :props="props">
                  <div class="flex items-center">
                    <q-icon name="mdi-cube" size="20px" color="secondary" class="q-mr-xs" />
                    {{ props.value }}
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-cant="props">
                <q-td :props="props">
                  <div class="flex">
                    <q-input outlined type="number" v-model="detalle_pedido[props.row.indice].quantity" dense
                      class="quantity-input"></q-input>
                    <q-btn icon="mdi-cached" color="primary" class="update-btn" @click="updatedQuantityOrder(props.row)"
                      @blur="updatedQuantityOrder(props.row)">
                      <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                        Actualizar cantidad
                      </q-tooltip>
                    </q-btn>
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-pre="props">
                <q-td :props="props">
                  <div class="flex">
                    <q-input outlined type="number" v-model="detalle_pedido[props.row.indice].price" dense
                      class="price-input" @blur="updatedPriceOrder(props.row)"></q-input>
                    <q-btn icon="mdi-cached" color="primary" class="update-btn" @click="updatedPriceOrder(props.row)">
                      <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                        Actualizar Precio
                      </q-tooltip>
                    </q-btn>
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-total="props">
                <q-td :props="props">
                  <div class="total-value">
                    {{
                      moneyFormated(
                        detalle_pedido[props.row.indice].quantity *
                        detalle_pedido[props.row.indice].price
                      )
                    }}
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-actions="props">
                <q-td :props="props">
                  <div>
                    <q-btn flat round color="negative" icon="mdi-delete" @click="deleteOrderItem(props.row)">
                      <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                        Eliminar
                      </q-tooltip>
                    </q-btn>
                  </div>
                </q-td>
              </template>

              <template v-slot:bottom>
                <div class="q-pa-md row items-center justify-end">
                  <div class="text-subtitle1 text-weight-medium">
                    Total:
                    <span class="text-secondary text-weight-bold">
                      {{ moneyFormated(calcularTotal) }}
                    </span>
                  </div>
                </div>
              </template>
            </q-table>

            <tableSkeletonLoader v-if="loading"></tableSkeletonLoader>

            <div v-if="!loading && detalle_pedido.length === 0" class="empty-state">
              <q-icon name="mdi-clipboard-text-off" size="64px" color="grey-5" />
              <p class="text-subtitle1 text-grey-7 q-mt-md">
                No hay productos en esta orden
              </p>
              <p class="text-caption text-grey-6" v-if="orderSelect">
                Haga clic en "Agregar Producto" para comenzar
              </p>
              <p class="text-caption text-grey-6" v-else>
                Seleccione una orden para ver su detalle
              </p>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { api } from "src/boot/axios";
import { onMounted, reactive, ref, computed, watch } from "vue";

import { moneyFormated } from "src/filterMoney";

//import components
import tableSkeletonLoader from "src/components/skeleton/tableSkeletonLoader.vue";
import modalAddProductOrden from "src/components/ProcesarOrdenes/modalAddProductOrden.vue";
import modalProcesarPedido from "src/components/ProcesarOrdenes/modalProcesarPedido.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

import { useOrdersProcesadasStore } from "src/stores/ordenes-procesadas-store";
const ordersProcesadas = useOrdersProcesadasStore();
const { orders } = storeToRefs(ordersProcesadas);

// Referencia a la URL de la API
const API_URL = ref(process.env.API_URL || "");

onMounted(async () => {
  try {
    await Promise.all([
      ordersProcesadas.connect(),
      getAllProducts(),
      getAllBrands(),
    ]);
  } catch (e) {
    console;
  }
});

// Variable computada que verifica si todos los precios son mayores a 0
const orderValidada = computed(() => {
  if (!detalle_pedido.value || detalle_pedido.value.length === 0) {
    return false;
  }

  // Verifica si hay algún elemento con precio igual a 0
  const hayPreciosCero = detalle_pedido.value.some(
    (item) => parseFloat(item.price) === 0 || !item.price
  );

  // Retorna true si no hay precios en 0, false si hay alguno
  return !hayPreciosCero;
});

// Calcular el total de la orden
const calcularTotal = computed(() => {
  if (!detalle_pedido.value || detalle_pedido.value.length === 0) {
    return 0;
  }

  return detalle_pedido.value.reduce((total, item) => {
    return total + parseFloat(item.price) * parseInt(item.quantity);
  }, 0);
});

const columns = [
  {
    name: "packaging_name",
    align: "left",
    label: "Empaque",
    field: "packaging_name",
    sortable: true,
  },
  {
    name: "code",
    align: "left",
    label: "Código",
    field: "code",
    sortable: true,
  },
  {
    name: "product_name",
    align: "left",
    label: "Producto",
    field: "product_name",
    sortable: true,
  },
  {
    name: "cant",
    align: "center",
    label: "Cantidad (Bultos)",
    field: "cant",
    sortable: true,
  },
  {
    name: "pre",
    align: "center",
    label: "Precio ($)",
    field: "pre",
    sortable: true,
  },
  {
    name: "total",
    align: "right",
    label: "Total ($)",
    field: "total",
    sortable: true,
  },
  {
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
  },
];

//let orders = ref([]);
const orderSelect = ref(null);
/**
 * Obtener todas las ordenes con status 3
 */
// const getAllOrders = async () => {
//   try {
//     const response = await api.get(`convertidora/orders/status/3`);
//     if (response.status == 200 || response.status == 201) {
//       orders.value = response.data;
//     }
//   } catch (e) {
//     console.log();
//   }
// };

let products = ref([]);
/**
 * Obtener todos los productos activos
 */
const getAllProducts = async () => {
  try {
    const response = await api.get(`convertidora/productsActives`);
    if (response.status == 200 || response.status == 201) {
      products.value = response.data.map((item) => {
        item.fullName = `${item.code}-${item.name}`;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

let brands = ref([]);
/**
 * Obtener todas las marcas activas
 */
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

let detalle_pedido = ref([]);
let loading = ref(false);

/**
 *
 * @param id
 * Obtener el detalle de la orden
 */
const getDetailPedido = async (id) => {
  detalle_pedido.value = [];
  loading.value = true;
  try {
    const response = await api.get(`convertidora/orders/detail/${id}`);
    if (response.status == 200 || response.status == 201) {
      detalle_pedido.value = response.data.map((i, index) => {
        i.indice = index;
        i.fullname = `${i.code}-${i.product_name}`;
        return i;
      });
    }
  } catch (e) {
    console.log(e);
  } finally {
    loading.value = false;
  }
};

/**
 *
 * @param item
 * Actualizar la cantidad de un item en la orden
 */
const updatedPriceOrder = async (item) => {
  try {
    let data = {
      price: parseFloat(item.price),
      order_id: item.order_id,
    };
    const response = await api.put(
      `convertidora/orders/updatedPrice/${item.id}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getDetailPedido(item.order_id);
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
/**
 *
 * @param item
 * Actualizar la cantidad de un item en la orden
 *
 */
const updatedQuantityOrder = async (item) => {
  try {
    let data = {
      quantity: parseInt(item.quantity),
      order_id: item.order_id,
    };
    const response = await api.put(
      `convertidora/orders/updatedQuantity/${item.id}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getDetailPedido(item.order_id);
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

/**
 * Eliminar un item de la orden
 * @param {Object} item - El item a eliminar
 */
const deleteOrderItem = async (item) => {
  try {
    // Aquí iría la llamada a la API para eliminar el item
    // Por ahora solo mostramos una notificación
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Funcionalidad de eliminación no implementada"
    );
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al intentar eliminar el producto"
    );
  }
};

let modelOrder = reactive({
  order_id: null,
  product_id: null,
  packaging_id: null,
  quantity: 0,
  price: 0,
  tipoPrecio: null,
});

const modal_add_product = ref(false);
/**
 * Abrir modal para agregar producto a la orden
 */
const openAddProductModal = () => {
  console.log(orderSelect.value);
  modelOrder.order_id = orderSelect.value;
  modal_add_product.value = true;
};

const closeModal = () => {
  modal_add_product.value = false;
  // Resetear los campos del modelo
  modelOrder.product_id = null;
  modelOrder.packaging_id = null;
  modelOrder.quantity = null;
  modelOrder.price = null;
  modelOrder.tipoPrecio = null;
};

/**
 * @param modelOrder
 * Agregar producto a la orden
 */
const addProductToOrder = async () => {
  modelOrder.order_id = orderSelect.value;
  modelOrder.price =
    modelOrder.tipoPrecio === "otro" ? modelOrder.price : modelOrder.tipoPrecio;
  modelOrder.quantity = parseInt(modelOrder.quantity);
  try {
    const response = await api.post(
      `convertidora/orders/${modelOrder.order_id}/items`,
      modelOrder
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getDetailPedido(orderSelect.value);
      closeModal();
    }
  } catch (e) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const modal_procesar_pedido = ref(false);
let modelProcesar = reactive({
  order_id: null,
  client_id: null,
  costoFlete: null,
  poseeSubsidio: false,
  montoSubsidiado: null,
  montoRetencion: null,
});

/**
 * Verificar si el monto subsidiado es mayor al costo de flete
 */
const montoExcedido = computed(() => {
  if (!modelProcesar.poseeSubsidio) return false;
  return (
    parseFloat(modelProcesar.montoSubsidiado) >
    parseFloat(modelProcesar.costoFlete)
  );
});

/**
 * Si el pedido no posee subsidio, se deshabilita el campo de monto subsidiado
 */
watch(
  () => modelProcesar.poseeSubsidio,
  (newValue) => {
    if (!newValue) {
      modelProcesar.montoSubsidiado = null;
    }
  }
);

/**
 * Configurar el pedido antes de procesarlo
 */
const configurarPedido = () => {
  let order = orders.value.find((item) => item.id === orderSelect.value);
  modelProcesar.client_id = order.client_id;
  modelProcesar.order_id = orderSelect.value;

  if (modelProcesar.poseeSubsidio) {
    modelProcesar.montoRetencion =
      modelProcesar.costoFlete - modelProcesar.montoSubsidiado;
  }

  if (modelProcesar.costoFlete === null) {
    modelProcesar.costoFlete = 0;
    modelProcesar.montoRetencion = 0;
    modelProcesar.montoSubsidiado = 0;
  } else {
    modelProcesar.costoFlete = parseFloat(modelProcesar.costoFlete);
    modelProcesar.montoSubsidiado = parseFloat(modelProcesar.montoSubsidiado);
  }
};

/**
 * Procesar el pedido
 * @param modelProcesar Objeto con los datos del pedido
 */
const procesarPedido = async () => {
  configurarPedido();
  try {
    const response = await api.post(
      `convertidora/procesarOrdenes`,
      modelProcesar
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      ordersProcesadas.getAllOrders();
      detalle_pedido.value = [];
      orderSelect.value = null;
      closeModalProcesar();

      // Abrir o descargar el PDF después del éxito
      openOrderReport(modelProcesar.order_id);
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

/**
 * Descarga el reporte de la orden en formato PDF
 * @param {number} orderId - ID de la orden
 */
const openOrderReport = (orderId) => {
  const reportUrl = `${API_URL.value}convertidora/reports/orderReportFinal/${orderId}`;

  //Método alternativo usando fetch para garantizar la descarga
  fetch(reportUrl)
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Orden-${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Error al descargar el PDF:", error);
      // Si falla, intentamos abrir directamente
      window.location.href = reportUrl;
    });
};

const closeModalProcesar = () => {
  modelProcesar.costoFlete = null;
  modelProcesar.poseeSubsidio = false;
  modelProcesar.montoSubsidiado = null;
  modelProcesar.montoRetencion = null;
  modal_procesar_pedido.value = false;
};
</script>

<style lang="scss" scoped>
.alert-warning {
  background-color: rgba(255, 193, 7, 0.2);
  border-left: 4px solid #ffc107;
  padding: 8px 12px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #856404;
}
</style>
