<template>
  <q-page padding>
    <div class="row q-col-gutter-md">
      <!-- Encabezado y controles -->
      <div class="col-12">
        <q-card class="no-shadow bg-transparent">
          <q-card-section>
            <div class="row items-center q-col-gutter-md">
              <div class="col-12 col-md-4">
                <div class="text-h5 text-weight-bold text-secondary">
                  <q-icon name="mdi-package-variant-closed" size="32px" class="q-mr-sm" />
                  Inventario de Productos
                  <q-badge color="primary" class="q-ml-sm" style="font-size: 18px">
                    {{ filteredProducts.length }}
                  </q-badge>
                </div>
              </div>
              <div class="col-12 col-md-8">
                <div class="row q-col-gutter-md">
                  <div class="col-12 col-md-3">
                    <q-btn label="Descargar Auditoria" class="btn-download-audit" icon="mdi-tray-arrow-down"
                      :loading="downloadingAudit" @click="downloadAudit()" />
                  </div>
                  <div class="col-12 col-md-5">
                    <q-input label="Buscar Producto" outlined v-model="searchQuery" dense bg-color="white">
                      <template v-slot:prepend>
                        <q-icon name="mdi-magnify" />
                      </template>
                      <template v-slot:append>
                        <q-icon v-if="searchQuery" name="close" @click="searchQuery = ''" class="cursor-pointer" />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-4">
                    <q-select v-model="viewMode" :options="viewOptions" outlined dense emit-value map-options
                      label="Vista" bg-color="white" />
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Estadísticas rápidas -->
      <div class="col-12">
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-3">
            <q-card class="bg-primary text-white">
              <q-card-section>
                <div class="text-h6">Total Productos</div>
                <div class="text-h3 text-weight-bold">
                  {{ productsInventory.length }}
                </div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-secondary text-white">
              <q-card-section>
                <div class="text-h6">Stock Bajo</div>
                <div class="text-h3 text-weight-bold">{{ lowStockCount }}</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-accent text-white">
              <q-card-section>
                <div class="text-h6">Sin Stock</div>
                <div class="text-h3 text-weight-bold">{{ noStockCount }}</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3">
            <q-card class="bg-positive text-white">
              <q-card-section>
                <div class="text-h6">Stock Óptimo</div>
                <div class="text-h3 text-weight-bold">{{ goodStockCount }}</div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>

      <!-- Contenido principal -->
      <div class="col-12">
        <q-card>
          <q-card-section class="q-pa-none">
            <!-- Vista de tarjetas -->
            <div v-if="viewMode === 'cards'" class="q-pa-md">
              <div v-if="filteredProducts.length === 0" class="text-center q-pa-lg">
                <q-icon name="mdi-alert-circle-outline" color="grey-7" size="48px" />
                <p class="text-h6 text-grey-7">No se encontraron productos</p>
              </div>
              <div v-else class="row q-col-gutter-md">
                <div v-for="item in filteredProducts" :key="item.id" class="col-12 col-sm-6 col-md-4 col-lg-2">
                  <q-card class="product-card">
                    <q-card-section class="bg-grey-2">
                      <div class="row items-center no-wrap">
                        <div class="col">
                          <div class="text-subtitle1 text-weight-bold">
                            {{ item.code }}
                          </div>
                          <div class="text-body2 ellipsis-2-lines">
                            {{ item.name_product }}
                          </div>
                        </div>
                        <div class="col-auto">
                          <q-chip :color="getStockStatusColor(item.quantity)" text-color="white" size="md">
                            Stock: {{ item.quantity }}
                          </q-chip>
                        </div>
                      </div>
                    </q-card-section>
                    <q-separator />
                    <q-card-section>
                      <div class="row items-center q-gutter-y-sm">
                        <div class="col-12">
                          <q-icon name="mdi-palette" size="18px" class="q-mr-xs" />
                          <span class="text-weight-medium">Color:</span>
                          <span class="q-ml-xs"> {{ item.name_color || "Sin color" }} </span>
                        </div>
                        <div class="col-12">
                          <q-icon name="mdi-package-variant" size="18px" class="q-mr-xs" />
                          <span class="text-weight-medium">Empaque:</span>
                          <span class="q-ml-xs">{{ item.name_packaging }}</span>
                        </div>
                        <div class="col-12">
                          <q-icon name="mdi-barcode" size="18px" class="q-mr-xs" />
                          <span class="text-weight-medium">SKU:</span>
                          <span class="q-ml-xs">{{
                            item.sku || item.code
                          }}</span>
                        </div>
                      </div>
                    </q-card-section>
                  </q-card>
                </div>
              </div>
            </div>

            <!-- Vista de tabla -->
            <div v-else>
              <q-table :rows="filteredProducts" :columns="columns" row-key="id" :pagination="{ rowsPerPage: 15 }"
                :loading="loading" :filter="searchQuery">
                <template v-slot:body-cell-quantity="props">
                  <q-td :props="props">
                    <q-chip :color="getStockStatusColor(props.value)" text-color="white" size="sm">
                      {{ props.value }}
                    </q-chip>
                  </q-td>
                </template>

                <template v-slot:body-cell-actions="props">
                  <q-td :props="props" class="q-gutter-x-sm">
                    <q-btn flat round size="sm" color="primary" icon="mdi-eye">
                      <q-tooltip>Ver detalles</q-tooltip>
                    </q-btn>
                    <q-btn flat round size="sm" color="secondary" icon="mdi-pencil">
                      <q-tooltip>Editar producto</q-tooltip>
                    </q-btn>
                    <q-btn flat round size="sm" color="amber" icon="mdi-history">
                      <q-tooltip>Historial de movimientos</q-tooltip>
                    </q-btn>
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
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { onMounted, ref, computed } from "vue";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

const notification = useNotificationAppStore();

// Estado
const productsInventory = ref([]);
const searchQuery = ref("");
const loading = ref(true);
const downloadingAudit = ref(false);
const viewMode = ref("cards");

// Opciones de vista
const viewOptions = [
  { label: "Tarjetas", value: "cards", icon: "mdi-view-grid" },
  { label: "Tabla", value: "table", icon: "mdi-view-list" },
];

// Columnas para la tabla
const columns = [
  {
    name: "code",
    align: "left",
    label: "Código",
    field: "code",
    sortable: true,
  },
  {
    name: "name_product",
    align: "left",
    label: "Producto",
    field: "name_product",
    sortable: true,
  },
  {
    name: "color",
    align: "left",
    label: "Color",
    field: "color",
    sortable: true,
  },
  {
    name: "category",
    align: "left",
    label: "Categoría",
    field: "category",
    sortable: true,
  },
  {
    name: "quantity",
    align: "center",
    label: "Stock",
    field: "quantity",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

// Productos filtrados
const filteredProducts = computed(() => {
  if (!searchQuery.value) return productsInventory.value;

  const searchTerm = searchQuery.value.toLowerCase();
  return productsInventory.value.filter(
    (product) =>
      (product.code && product.code.toLowerCase().includes(searchTerm)) ||
      (product.name_product &&
        product.name_product.toLowerCase().includes(searchTerm)) ||
      (product.color && product.color.toLowerCase().includes(searchTerm)) ||
      (product.category && product.category.toLowerCase().includes(searchTerm))
  );
});

// Contadores para estadísticas
const lowStockCount = computed(() => {
  return productsInventory.value.filter(
    (product) => product.quantity > 0 && product.quantity <= 5
  ).length;
});

const noStockCount = computed(() => {
  return productsInventory.value.filter((product) => product.quantity <= 0)
    .length;
});

const goodStockCount = computed(() => {
  return productsInventory.value.filter((product) => product.quantity > 5)
    .length;
});

// Obtener color según el estado del stock
const getStockStatusColor = (quantity) => {
  if (quantity <= 0) return "negative";
  if (quantity <= 5) return "warning";
  return "positive";
};

const downloadAudit = async () => {
  try {
    downloadingAudit.value = true;
    const response = await api.get("convertidora/reports/productAudit", {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const date = new Date().toISOString().slice(0, 10);
    link.setAttribute("download", `Auditoria-Inventario-${date}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Error al descargar auditoría:", e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al descargar la auditoría"
    );
  } finally {
    downloadingAudit.value = false;
  }
};

// Cargar datos
const getAllProductsInventory = async () => {
  try {
    loading.value = true;
    const response = await api.get(`convertidora/productsInventory`);
    if (response.status == 200 || response.status == 201) {
      productsInventory.value = response.data;
    }
  } catch (e) {
    console.error("Error al cargar inventario:", e);
  } finally {
    loading.value = false;
  }
};

// Inicialización
onMounted(() => {
  getAllProductsInventory();
});
</script>

<style lang="scss">
.product-card {
  transition: all 0.3s ease;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
}

.ellipsis-2-lines {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.no-shadow {
  box-shadow: none;
}

.btn-download-audit {
  background-color: #fff;
  color: $secondary;
  border-radius: 25px;
  padding: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: $secondary;
    transform: translateY(-5px);
    color: white !important;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
}
</style>
