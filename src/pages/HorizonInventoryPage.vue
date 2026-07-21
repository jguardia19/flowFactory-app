<template>
  <q-page padding>
    <div class="row q-col-gutter-md">
      <!-- Encabezado -->
      <div class="col-12">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div class="col-auto">
                <div class="text-h5 q-mb-md">
                  <q-icon name="mdi-warehouse" size="28px" class="q-mr-sm" />
                  Inventario Horizon
                </div>
              </div>
              <div class="col-auto">
                <q-btn color="white" class="q-mr-sm" text-color="primary" icon="mdi-tray-arrow-down"
                  label="Descargar Auditoria" @click="downloadAudit()" />
                <q-btn color="white" text-color="primary" icon="mdi-history" label="Ver Historial" @click="goToHistory"
                  unelevated />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Formulario de selección -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <!-- Card de cantidad disponible -->
            <div v-if="availableStock" class="row q-mb-md">
              <div class="col-12">
                <q-card class="bg-info text-white">
                  <q-card-section class="q-pa-md">
                    <div class="text-h6">
                      <q-icon name="mdi-package-check" class="q-mr-sm" />
                      Stock Disponible
                    </div>
                    <div class="text-h4 text-weight-bold">
                      {{ availableStock.quantity }} unidades
                    </div>
                    <div class="text-body2">
                      {{ product?.code }} - {{ product?.name }} ({{ empaque?.name }})
                    </div>
                  </q-card-section>
                </q-card>
              </div>
            </div>

            <div class="row q-col-gutter-md">
              <div class="col-md-4 col-sm-6 col-xs-12">
                <q-select outlined :options="brands" option-value="id"
                  :option-label="(item) => item ? item.name : 'Empaque no disponible'" emit-value map-options
                  v-model="empaqueId" @update:model-value="selectEmpaque(empaqueId)" label="Selecciona Empaque"
                  class="selection">
                  <template v-slot:prepend>
                    <q-icon name="mdi-package-variant" color="secondary" />
                  </template>
                </q-select>
              </div>

              <div class="col-md-4 col-sm-6 col-xs-12" v-if="productsStore.productos.length > 0">
                <q-select outlined :options="productsStore.productos" option-value="id"
                  :option-label="(item) => item ? `${item.code}-${item.name}` : 'Producto no disponible'" emit-value
                  map-options v-model="productId" @update:model-value="selectProduct(productId)"
                  label="Selecciona Producto" class="selection" :disable="!empaqueId">
                  <template v-slot:prepend>
                    <q-icon name="mdi-cube" color="secondary" />
                  </template>
                </q-select>
              </div>

              <div class="col-md-4 col-sm-6 col-xs-12">
                <q-input outlined type="number" v-model="quantity" label="Cantidad" min="1"
                  :max="availableStock?.quantity || 0" :disable="!productId || !availableStock"
                  :error="quantity > (availableStock?.quantity || 0)"
                  :error-message="quantity > (availableStock?.quantity || 0) ? 'Excede el stock disponible' : ''">
                  <template v-slot:prepend>
                    <q-icon name="mdi-counter" color="secondary" />
                  </template>
                  <template v-slot:hint v-if="availableStock">
                    Máximo disponible: {{ availableStock.quantity }}
                  </template>
                </q-input>
              </div>

              <div class="col-12 text-right">
                <q-btn label="Agregar al inventario" color="secondary" icon-right="mdi-plus" @click="addToInventory()"
                  :disable="!empaqueId || !productId || !quantity || quantity <= 0 || quantity > (availableStock?.quantity || 0)"
                  class="q-px-md" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de inventario -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-format-list-bulleted" class="q-mr-sm" />
              Inventario Horizon
            </div>
            <q-table :rows="horizonInventory" :columns="columns" row-key="id" flat bordered
              :pagination="{ rowsPerPage: 10 }" :loading="loading">
              <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="text-center">
                  <q-btn round flat icon="mdi-undo-variant" color="primary" @click="returnToInventory(props.row)"
                    size="sm">
                    <q-tooltip>Retornar al inventario</q-tooltip>
                  </q-btn>
                  <q-btn round flat icon="mdi-trash-can" color="negative" @click="deleteItem(props.row.id)" size="sm">
                    <q-tooltip>Eliminar</q-tooltip>
                  </q-btn>
                </q-td>
              </template>

              <template v-slot:no-data>
                <div class="full-width row flex-center q-pa-md">
                  <div class="text-center">
                    <q-icon name="mdi-warehouse" size="48px" color="grey-5" />
                    <p class="text-h6 text-grey-7">No hay productos en el inventario</p>
                  </div>
                </div>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Modal para retornar al inventario -->
    <ModalReturnInventory :modal="showReturnModal" :selectedItem="selectedItem" @close="closeReturnModal"
      @return="handleReturn" />
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import ModalReturnInventory from "src/components/HorizonInventory/ModalReturnInventory.vue";

// Stores
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import { useProductsStore } from "src/stores/products-store";

const notification = useNotificationAppStore();
const productsStore = useProductsStore();
const router = useRouter();

// Variables reactivas
const brands = ref([]);
const horizonInventory = ref([]);
const availableStock = ref(null);
const empaqueId = ref(null);
const productId = ref(null);
const quantity = ref(null);
const loading = ref(false);

// Variables para el modal de retorno
const showReturnModal = ref(false);
const selectedItem = ref(null);

// Referencias para productos y empaques seleccionados
const product = ref();
const empaque = ref();

// Columnas de la tabla
const columns = [
  { name: "product", align: "left", label: "Producto", field: "product_name" },
  { name: "packaging", align: "left", label: "Empaque", field: "packaging_name" },
  { name: "quantity", align: "center", label: "Cantidad", field: "quantity" },
  { name: "created_at", align: "center", label: "Fecha", field: "created_at" },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

// Funciones
const selectProduct = (id) => {
  if (id && productsStore.productos.length > 0) {
    product.value = productsStore.productos.find((prod) => prod.id === id);
  }
  getInventorySelect();
};

const selectEmpaque = (id) => {
  empaque.value = brands.value.find((brand) => brand.id === id);
  if (productId.value) {
    getInventorySelect();
  }
};

/**
 * Obtener el inventario de un producto en específico
 */
const getInventorySelect = async () => {
  try {
    if (empaqueId.value && productId.value) {
      productId.value = parseInt(productId.value);
      empaqueId.value = parseInt(empaqueId.value);
      const response = await api.get(`convertidora/inventory/${productId.value}/${empaqueId.value}`);
      if (response.status === 200) {
        availableStock.value = response.data;
        // Resetear cantidad si excede el stock disponible
        if (quantity.value && quantity.value > response.data.quantity) {
          quantity.value = null;
        }
      }
    }
  } catch (error) {
    console.error("Error al cargar inventario:", error);
    availableStock.value = null;
  }
};

const addToInventory = async () => {
  if (!product.value || !empaque.value || !quantity.value) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "Selecciona un producto, empaque y cantidad válidos"
    );
    return;
  }

  if (quantity.value > availableStock.value?.quantity) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "La cantidad excede el stock disponible"
    );
    return;
  }

  try {
    const data = {
      product_id: product.value.id,
      packaging_id: empaque.value.id,
      quantity: parseInt(quantity.value)
    };

    const response = await api.post('convertidora/inventory/dispatch', data);

    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        "Producto agregado al inventario Horizon"
      );

      // Limpiar formulario
      empaqueId.value = null;
      productId.value = null;
      quantity.value = null;
      product.value = null;
      empaque.value = null;
      availableStock.value = null;

      // Recargar inventario
      getHorizonInventory();
    }
  } catch (error) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      error.response?.data?.message || "Error al agregar producto"
    );
  }
};

const getHorizonInventory = async () => {
  try {
    loading.value = true;
    const response = await api.get('convertidora/inventory_horizon');

    if (response.status === 200) {
      horizonInventory.value = response.data;
    }
  } catch (error) {
    console.error("Error al cargar inventario:", error);
  } finally {
    loading.value = false;
  }
};

const getAllBrands = async () => {
  try {
    const response = await api.get('convertidora/brands');
    if (response.status === 200) {
      brands.value = response.data.filter(item => item.status === 1);
    }
  } catch (error) {
    console.error("Error al cargar empaques:", error);
  }
};

const returnToInventory = (item) => {
  selectedItem.value = item;
  showReturnModal.value = true;
};

const closeReturnModal = () => {
  showReturnModal.value = false;
  selectedItem.value = null;
};

const handleReturn = async ({ item, quantity: returnQuantity }) => {
  try {
    const data = {
      product_id: item.product_id,
      packaging_id: item.packaging_id,
      quantity: returnQuantity
    };

    const response = await api.post('convertidora/inventory/return', data);

    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        `${returnQuantity} unidades retornadas al inventario`
      );

      closeReturnModal();
      getHorizonInventory();

      // Si se seleccionó el mismo producto/empaque, actualizar stock disponible
      if (productId.value && empaqueId.value) {
        getInventorySelect();
      }
    }
  } catch (error) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      error.response?.data?.message || "Error al retornar producto"
    );
  }
};

const deleteItem = async (id) => {
  try {
    const response = await api.delete(`convertidora/horizon-inventory/${id}`);

    if (response.status === 200) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        "Producto eliminado del inventario"
      );
      getHorizonInventory();
    }
  } catch (error) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      error.response?.data?.message || "Error al eliminar producto"
    );
  }
};

// Navegar al historial
const goToHistory = () => {
  router.push({ name: "admin-historial-traslados" });
};

const downloadingAudit = ref(false);

const downloadAudit = async () => {
  try {
    downloadingAudit.value = true;
    const response = await api.get("convertidora/inventory_horizon/report/audit", {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const date = new Date().toISOString().slice(0, 10);
    link.setAttribute("download", `Auditoria-horizon-productos-${date}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Error al descargar auditoría:", e);
  }
  finally {
    downloadingAudit.value = false;
  }
};

// Inicialización
onMounted(async () => {
  try {
    await Promise.all([
      productsStore.getAllProducts(),
      getAllBrands(),
      getHorizonInventory()
    ]);
  } catch (error) {
    console.error("Error al cargar datos iniciales:", error);
  }
});
</script>

<style scoped>
.selection {
  margin-bottom: 16px;
}
</style>
