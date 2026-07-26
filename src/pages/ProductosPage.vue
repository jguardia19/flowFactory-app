<template>
  <q-page padding>
    <modalCreateProduct :datos="modelProduct" :modal="modal_producto" :title="titleModal" :action="accion"
      :colores="colors" @save="saveNewProduct" @updated="updatedProduct" @close="closeModal"></modalCreateProduct>

    <modal-confirm-change-status :modal="modal_confirm_status" :product="productSelected"
      @close="closeModalConfirmStatus" @confirm="updatedStatusProduct"></modal-confirm-change-status>

    <div class="row q-col-gutter-md">
      <!-- Encabezado y controles -->
      <div class="col-12">
        <q-card class="product-header-card">
          <q-card-section>
            <div class="row items-center q-col-gutter-md">
              <div class="col-12 col-md-6">
                <div class="text-h5 text-weight-bold text-secondary">
                  <q-icon name="mdi-tag" size="32px" class="q-mr-sm" />
                  Productos
                  <q-badge color="primary" class="q-ml-sm">{{
                    productsStore.totalProducts
                  }}</q-badge>
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="row q-col-gutter-md">
                  <div class="col-12 col-md-8">
                    <q-input label="Buscar Producto" outlined v-model="buscar" dense bg-color="white"
                      class="product-search">
                      <template v-slot:prepend>
                        <q-icon name="search" />
                      </template>
                      <template v-slot:append>
                        <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-4 flex items-center justify-end">
                    <q-btn color="primary" icon-right="add_circle_outline" label="Crear Producto"
                      @click="createProduct()" class="full-width" />
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de productos -->
      <div class="col-12">
        <q-card class="product-table-card">
          <q-card-section class="q-pa-none">
            <q-table :rows="productsStore.productos" :columns="columns" row-key="name" :filter="buscar"
              :rows-per-page-options="[15, 30, 50, 0]" :pagination="{ rowsPerPage: 15 }" flat bordered
              class="product-table" :loading="loading">
              <template v-slot:loading>
                <q-inner-loading showing color="primary">
                  <q-spinner size="50px" color="primary" />
                </q-inner-loading>
              </template>

              <template v-slot:body-cell-price_1="props">
                <q-td :props="props" class="text-weight-medium">
                  {{ moneyFormated(props.row.precio_1) }}
                </q-td>
              </template>

              <template v-slot:body-cell-price_2="props">
                <q-td :props="props" class="text-weight-medium">
                  {{ moneyFormated(props.row.precio_2) }}
                </q-td>
              </template>

              <template v-slot:body-cell-price_3="props">
                <q-td :props="props" class="text-weight-medium">
                  {{ moneyFormated(props.row.precio_3) }}
                </q-td>
              </template>

              <template v-slot:body-cell-price_costo="props">
                <q-td :props="props" class="text-weight-medium">
                  {{ moneyFormated(props.row.precio_costo) }}
                </q-td>
              </template>
              <template v-slot:body-cell-estado="props">
                <q-td :props="props">
                  <div class="status-container">
                    <q-chip outline :color="props.row.status === 1 ? 'green-7' : 'negative'" text-color="white"
                      :icon="props.row.status === 1 ? 'mdi-check-circle' : 'warning'" size="sm">
                      <span v-if="props.row.status === 1">Activo</span>
                      <span v-else>Inactivo</span>
                    </q-chip>
                    <q-toggle :model-value="Boolean(props.row.status)"
                      @update:model-value="(val) => toggleProductStatus(props.row, val)" checked-icon="check"
                      color="green" unchecked-icon="clear" size="sm" />
                  </div>
                </q-td>
              </template>

              <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="text-center">
                  <div class="row justify-center no-wrap">
                    <q-btn flat round color="info" icon="mdi-eye" size="sm" class="q-mx-xs">
                      <q-tooltip class="bg-info text-white shadow-4" :offset="[10, 10]">
                        Ver Producto
                      </q-tooltip>
                    </q-btn>

                    <q-btn flat round color="warning" icon="mdi-pencil" size="sm" class="q-mx-xs"
                      @click="editedItem(props.row)">
                      <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                        Editar Producto
                      </q-tooltip>
                    </q-btn>
                  </div>
                </q-td>
              </template>

              <template v-slot:no-data>
                <div class="full-width row flex-center q-pa-md">
                  <div class="text-center">
                    <q-icon name="mdi-alert-circle-outline" color="grey-7" size="48px" />
                    <p class="text-h6 text-grey-7">
                      No se encontraron productos
                    </p>
                  </div>
                </div>
              </template>
            </q-table>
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

//import filter
import { moneyFormated } from "src/filterMoney";

//import components
import modalCreateProduct from "src/components/Productos/modalCreateProduct.vue";
import modalConfirmChangeStatus from "src/components/Productos/modalConfirmChangeStatus.vue";


const buscar = ref("");
const loading = ref(false);
const columns = [
  {
    name: "code",
    align: "center",
    label: "Código",
    field: "code",
    sortable: true,
  },
  {
    name: "name",
    align: "left",
    label: "Producto",
    field: "name",
    sortable: true,
  },
  {
    name: "description",
    align: "left",
    label: "Descripción",
    field: "description",
    sortable: true,
  },
  {
    name: "name_color",
    align: "center",
    label: "Color",
    field: "name_color",
    sortable: true,
  },
  {
    name: "price_1",
    align: "right",
    label: "Precio 1",
    field: "price_1",
    sortable: true,
  },
  {
    name: "price_2",
    align: "right",
    label: "Precio 2",
    field: "price_2",
    sortable: true,
  },
  {
    name: "price_3",
    align: "right",
    label: "Precio 3",
    field: "price_3",
    sortable: true,
  },
  {
    name: "price_costo",
    align: "right",
    label: "Precio Costo($)",
    field: "price_costo",
    sortable: true,
  },
  {
    name: "peso",
    align: "center",
    label: "Peso (Kg)",
    field: "peso",
    sortable: true,
  },
  {
    name: "width",
    align: "center",
    label: "Ancho(cm)",
    field: "width",
    sortable: true,
  },
  {
    name: "large",
    align: "center",
    label: "Largo(cm)",
    field: "large",
    sortable: true,
  },
  {
    name: "height",
    align: "center",
    label: "Alto(cm)",
    field: "height",
    sortable: true,
  },
  { name: "estado", align: "center", label: "Estatus", field: "estado" },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(() => {
  productsStore.connect();
  productsStore.getAllProducts();
  getAllColors();
});

// const getAllProducts = async () => {
//   loading.value = true;
//   try {
//     const response = await api.get(`convertidora/products`);
//     if (response.status == 200 || response.status == 201) {
//       productos.value = response.data;
//     }
//   } catch (e) {
//     console.log(e);
//     notification.setActiveNotification(
//       "error",
//       "mdi-alert",
//       "Error al cargar los productos"
//     );
//   } finally {
//     loading.value = false;
//   }
// };

let colors = ref([]);
const getAllColors = async () => {
  try {
    const response = await api.get(`convertidora/colorsActives`);
    if (response.status == 200 || response.status == 201) {
      colors.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_producto = ref(false);
let modelProduct = reactive({
  code: "",
  name: "",
  color_id: null,
  description: "",
  precio_1: 0,
  precio_2: 0,
  precio_3: 0,
  precio_4: 0,
  precio_costo: 0,
  width: 0,
  height: 0,
  large: 0,
  peso: 0,
  status: 1,
});
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear producto nuevo" : "Editar Producto";
});
const createProduct = () => {
  accion.value = "add";
  modal_producto.value = true;
};

const saveNewProduct = async () => {
  try {
    const response = await api.post(`convertidora/products`, modelProduct);
    if (response.status == 201 || response.status == 200) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      productsStore.getAllProducts();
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
  modal_producto.value = false;
  modelProduct.code = "";
  modelProduct.name = "";
  modelProduct.color_id = null;
  modelProduct.description = "";
  modelProduct.precio_1 = 0;
  modelProduct.precio_2 = 0;
  modelProduct.precio_3 = 0;
  modelProduct.precio_4 = 0;
  modelProduct.precio_costo = 0;
  modelProduct.width = 0;
  modelProduct.height = 0;
  modelProduct.large = 0;
  modelProduct.peso = 0;
};

const idUpdated = ref(null);
const editedItem = (item) => {
  idUpdated.value = item.id;
  modelProduct.name = item.name;
  modelProduct.code = item.code;
  modelProduct.description = item.description;
  modelProduct.color_id = item.color_id;
  modelProduct.precio_1 = item.precio_1;
  modelProduct.precio_2 = item.precio_2;
  modelProduct.precio_3 = item.precio_3;
  modelProduct.precio_4 = item.precio_4;
  modelProduct.precio_costo = item.precio_costo;
  modelProduct.width = item.width;
  modelProduct.height = item.height;
  modelProduct.large = item.large;
  modelProduct.peso = item.peso;
  accion.value = "edit";
  modal_producto.value = true;
};

const updatedProduct = async () => {
  try {
    parseFloat(modelProduct.height);
    parseFloat(modelProduct.large);
    parseFloat(modelProduct.peso);
    parseFloat(modelProduct.width);
    const response = await api.put(
      `convertidora/products/${idUpdated.value}`,
      modelProduct
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      productsStore.getAllProducts();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al actualizar el producto"
    );
  }
};

const modal_confirm_status = ref(false);
const productSelected = ref({});
const statusProduct = ref(null);
const toggleProductStatus = (product, newStatus) => {
  console.log(product, newStatus);
  productSelected.value = { ...product };
  statusProduct.value = newStatus;
  modal_confirm_status.value = true;
}

const updatedStatusProduct = async (product, newStatus) => {
  try {
    // Convertir boolean a 1/0 para el backend

    let data = {
      status: statusProduct.value ? 1 : 0,
      product_id: productSelected.value.id,
      name: productSelected.value.name,
    };

    const response = await api.put(`convertidora/products/status/${productSelected.value.id}`, data);

    if (response.status === 200 || response.status === 201) {
      // Actualizar el estado local
      //product.estado = statusValue;

      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        `Producto ${newStatus ? 'activado' : 'desactivado'} correctamente`
      );

      // Refrescar la lista de productos
      productsStore.getAllProducts();
      closeModalConfirmStatus();
    }
  } catch (error) {
    console.error(error);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cambiar el estado del producto"
    );
  }
};

const closeModalConfirmStatus = () => {
  productSelected.value = {};
  statusProduct.value = null;
  modal_confirm_status.value = false;
};
</script>

<style lang="scss" scoped>
.status-container {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
}

.product-header-card {
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-table-card {
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-search {
  .q-field__control {
    border-radius: 8px;
  }
}

.product-table {
  .q-table__top {
    padding: 16px;
  }
}
</style>
