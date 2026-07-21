<template>
  <q-dialog v-model="modal">
    <q-card style="width: 1100px; max-width: 90vw" class="detail-modal">
      <q-card-section class="bg-secondary text-white header-section">
        <div class="text-h6 flex items-center">
          <q-icon name="mdi-clipboard-text-outline" size="24px" class="q-mr-sm" />
          Detalle de orden:
          <span class="order-number q-ml-sm">{{ pedido.num_order }}</span>
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')" size="md">
          <q-tooltip>Cerrar</q-tooltip>
        </q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section style="max-height: 70vh" class="scroll bg-white text-black content-section">
        <div class="row q-col-gutter-md">
          <!-- Información del cliente -->
          <div class="col-12">
            <q-card flat bordered class="client-info-card">
              <q-card-section class="q-py-sm">
                <div class="row items-center">
                  <div class="col-auto">
                    <q-avatar color="secondary" text-color="white" size="42px">
                      {{
                        pedido.nameClient
                          ? pedido.nameClient[0].toUpperCase()
                          : "C"
                      }}
                    </q-avatar>
                  </div>
                  <div class="col q-ml-md">
                    <div class="text-h6">{{ pedido.nameClient }}</div>
                    <div class="text-caption text-grey-8" v-if="pedido.email">
                      <q-icon name="mdi-email" size="16px" class="q-mr-xs" />
                      {{ pedido.email }}
                    </div>
                    <div class="text-caption text-grey-8" v-if="pedido.phone">
                      <q-icon name="mdi-phone" size="16px" class="q-mr-xs" />
                      {{ pedido.phone }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <q-chip outline :color="getStatusColor(pedido.id_status)"
                      :text-color="getStatusColor(pedido.id_status)" :icon="getStatusIcon(pedido.id_status)">
                      {{ pedido.order_status || "Pendiente" }}
                    </q-chip>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>


          <!-- Información del pedido -->
          <div class="col-12 col-md-12">
            <q-card flat bordered class="order-info-card">
              <q-card-section class="q-py-sm">
                <div class="text-subtitle1 text-weight-medium flex items-center">
                  <q-icon name="mdi-information-outline" color="secondary" size="24px" class="q-mr-sm" />
                  Información del pedido
                </div>
                <q-separator class="q-my-sm" />
                <div class="row q-col-gutter-sm">
                  <div class="col-3">
                    <div class="text-caption text-grey-8">
                      Fecha de creación
                    </div>
                    <div class="text-body1">
                      <q-icon name="mdi-calendar" size="16px" color="grey-7" class="q-mr-xs" />
                      {{ formatDate(pedido.created_at) }}
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Vendedor</div>
                    <div class="text-body1">
                      <q-icon name="mdi-face-agent" size="16px" color="secondary" class="q-mr-xs" />
                      {{ pedido.name_seller || "No asignado" }}
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">
                      Productos totales
                    </div>
                    <div class="text-body1">
                      <q-icon name="mdi-tag-multiple" size="16px" color="purple" class="q-mr-xs" />
                      {{ pedido.total_products || details.length || 0 }}
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Prioridad</div>
                    <div class="text-body1">
                      <q-icon name="mdi-flag" size="16px" color="red" class="q-mr-xs" />
                      {{ pedido.priority || "Normal" }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Información de envío -->
          <div class="col-12 col-md-12">
            <q-card flat bordered class="shipping-info-card">
              <q-card-section class="q-py-sm">
                <div class="text-subtitle1 text-weight-medium flex items-center">
                  <q-icon name="mdi-truck-delivery" color="primary" size="24px" class="q-mr-sm" />
                  Información de envío
                </div>
                <q-separator class="q-my-sm" />

                <div class="row q-col-gutter-md">
                  <div class="col-12">
                    <div class="q-gutter-md transport-options">
                      <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Torton" label="Torton"
                        v-model="pedido.truck" color="secondary" class="transport-radio" />
                      <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Trailer" label="Trailer"
                        v-model="pedido.truck" color="secondary" class="transport-radio" />
                      <q-radio checked-icon="task_alt" unchecked-icon="panorama_fish_eye" val="Otro" label="Otro"
                        v-model="pedido.truck" color="secondary" class="transport-radio" />
                    </div>
                  </div>
                  <!-- Select para Servicios -->
                  <div class="col-6">
                    <div class="text-caption text-grey-8 q-mb-xs">Servicio</div>
                    <q-select v-model="selectedService" :options="services" option-label="name" option-value="id"
                      outlined dense emit-value map-options @update:model-value="updateService">
                      <template v-slot:prepend>
                        <q-icon name="mdi-cog" color="primary" />
                      </template>
                    </q-select>
                  </div>

                  <!-- Select para Direcciones -->
                  <div class="col-6">
                    <div class="text-caption text-grey-8 q-mb-xs">Dirección</div>
                    <q-select v-model="selectedAddress" :options="address" option-label="full_address" option-value="id"
                      outlined dense emit-value map-options @update:model-value="updateAddress">
                      <template v-slot:prepend>
                        <q-icon name="mdi-map-marker" color="primary" />
                      </template>
                    </q-select>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Detalle del pedido -->
          <div class="col-12">
            <q-card flat bordered class="products-table-card">
              <q-card-section class="q-pa-none">
                <div class="text-subtitle1 text-weight-medium q-pa-md flex items-center">
                  <q-icon name="mdi-tag" color="secondary" size="24px" class="q-mr-sm" />
                  Detalle del pedido
                  <q-space />
                  <q-chip color="purple" text-color="white">
                    {{ details.length }} productos
                  </q-chip>
                </div>
                <q-separator />

                <!-- Buscador -->
                <div class="q-pa-md">
                  <q-input dense outlined v-model="buscar" placeholder="Buscar producto" class="search-input">
                    <template v-slot:prepend>
                      <q-icon name="search" />
                    </template>
                    <template v-slot:append>
                      <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
                    </template>
                  </q-input>
                </div>

                <!-- Items del pedido -->
                <div class="products-items q-pa-md">
                  <div v-for="(item) in filteredDetails" :key="item.id" class="product-item q-mb-md">
                    <q-card flat bordered class="product-card">
                      <q-card-section class="q-pa-md">
                        <div class="row q-col-gutter-md items-center">

                          <!-- Select de Empaque -->
                          <div class="col-3">
                            <div class="text-caption text-grey-8 q-mb-xs">Empaque</div>
                            <q-select v-model="item.packaging_id" :options="brands" option-label="name"
                              option-value="id" outlined dense emit-value map-options
                              :disable="item.dispatch_status === 'Completamente despachado'"
                              @update:model-value="updatePackaging(item, $event)">
                              <template v-slot:prepend>
                                <q-icon name="mdi-package-variant" color="amber-9" />
                              </template>
                            </q-select>
                          </div>

                          <!-- Select de Producto -->
                          <div class="col-4">
                            <div class="text-caption text-grey-8 q-mb-xs">Producto</div>
                            <q-select v-model="item.product_id" :options="productsStore.productos" option-label="name"
                              option-value="id" outlined dense emit-value map-options use-input input-debounce="300"
                              :disable="item.dispatch_status === 'Completamente despachado'" @filter="filterProducts"
                              @update:model-value="updateProduct(item, $event)">
                              <template v-slot:prepend>
                                <q-icon name="mdi-tag" color="secondary" />
                              </template>
                              <template v-slot:option="scope">
                                <q-item v-bind="scope.itemProps">
                                  <q-item-section>
                                    <q-item-label>{{ scope.opt.fullname }}</q-item-label>
                                    <q-item-label caption v-if="scope.opt.description">
                                      {{ scope.opt.description }}
                                    </q-item-label>
                                  </q-item-section>
                                </q-item>
                              </template>
                            </q-select>
                          </div>

                          <!-- Input de Cantidad -->
                          <div class="col-2">
                            <div class="text-caption text-grey-8 q-mb-xs">Cantidad (Bultos)</div>
                            <div class="flex items-center">
                              <q-input outlined dense type="number" v-model="item.quantity" class="quantity-input"
                                min="1" @blur="updateQuantity(item)"
                                :disable="item.dispatch_status === 'Completamente despachado'" />
                            </div>
                          </div>
                          <div class="col-2">
                            <div class="text-caption text-grey-8 q-mb-xs">Cantidad (Bultos)</div>
                            <div class="flex items-center">
                              <q-input outlined dense type="number" v-model="item.quantity" class="quantity-input"
                                min="1" @blur="updateQuantity(item)"
                                :disable="item.dispatch_status === 'Completamente despachado'" />
                            </div>
                          </div>

                          <!-- Acciones -->
                          <div class="col-auto">
                            <q-btn flat round color="negative" icon="mdi-delete" class="q-mt-md" size="sm"
                              @click="confirmDelete(item)"
                              :disable="item.dispatch_status === 'Completamente despachado'">
                              <q-tooltip>Eliminar producto</q-tooltip>
                            </q-btn>
                          </div>
                        </div>
                      </q-card-section>
                    </q-card>
                  </div>

                  <!-- Estado vacío -->
                  <div v-if="filteredDetails.length === 0" class="text-center q-pa-xl">
                    <q-icon name="mdi-tag-off" size="60px" color="grey-5" />
                    <div class="text-subtitle1 text-grey-8 q-mt-sm">
                      No hay productos
                    </div>
                    <div class="text-caption text-grey-7">
                      Este pedido no tiene productos o no se encontraron coincidencias
                    </div>
                  </div>

                  <!-- Botón para agregar producto -->
                  <div class="text-center q-mt-md">
                    <q-btn color="primary" icon="mdi-plus" label="Agregar Producto" @click="addNewProduct" outline />
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white footer-section">
        <q-btn flat color="negative" icon="mdi-close" label="Cerrar" @click="emit('close')" />
        <q-btn color="primary" icon="mdi-printer" label="Imprimir" @click="printOrder" />
      </q-card-actions>
    </q-card>

    <!-- Diálogo de confirmación para eliminar -->
    <q-dialog v-model="confirmDeleteDialog" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-avatar icon="mdi-alert" color="negative" text-color="white" />
          <span class="q-ml-sm">¿Está seguro de eliminar este producto del pedido?</span>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="primary" v-close-popup />
          <q-btn flat label="Eliminar" color="negative" v-close-popup @click="deleteProduct" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed, watch } from "vue";
import { date } from "quasar";

import { useProductsStore } from "src/stores/products-store";
const productsStore = useProductsStore();

const props = defineProps({
  modal: Boolean,
  pedido: Object,
  datos: Object,
  details: Array,
  address: Array,
  services: {
    type: Array,
    default: () => []
  },
  address: {
    type: Array,
    default: () => []
  },
  trucks: Array,
  brands: Array,
  packagings: {
    type: Array,
    default: () => []
  },
  products: {
    type: Array,
    default: () => []
  }
});

const { modal, pedido, datos, details, services, address } = toRefs(props);
const emit = defineEmits([
  "close",
  "save",
  "updated",
  "updatedPrice",
  "updatedQuantity",
  "deleteProduct",
  "updateService",
  "updateAddress"
]);

const buscar = ref("");
const confirmDeleteDialog = ref(false);
const selectedProduct = ref(null);
const selectedService = ref(null);
const selectedAddress = ref(null);

const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "packaging_name",
    align: "left",
    label: "Empaque",
    field: "packaging_name",
    sortable: true,
  },
  {
    name: "fullname",
    align: "left",
    label: "Producto",
    field: "fullname",
    sortable: true,
  },
  {
    name: "cant",
    align: "center",
    label: "Cantidad (Bultos)",
    field: "cant",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

// Función para formatear fechas
const formatDate = (dateString) => {
  if (!dateString) return "No disponible";
  return date.formatDate(dateString, "DD/MM/YYYY HH:mm");
};

// Función para obtener el color según el estado
const getStatusColor = (statusId) => {
  switch (statusId) {
    case 1:
      return "light-blue-9";
    case 2:
      return "amber-9";
    case 3:
      return "purple-9";
    case 4:
      return "red-8";
    case 5:
      return "light-green-9";
    case 6:
      return "grey-7";
    default:
      return "grey";
  }
};

// Función para obtener el icono según el estado
const getStatusIcon = (statusId) => {
  switch (statusId) {
    case 1:
      return "mdi-clipboard-list";
    case 2:
      return "mdi-warehouse";
    case 3:
      return "mdi-truck-fast-outline";
    case 4:
      return "mdi-package-variant-closed-check";
    case 5:
      return "mdi-cash-check";
    case 6:
      return "mdi-pause-circle";
    default:
      return "mdi-help-circle";
  }
};

// Función para confirmar eliminación
const confirmDelete = (product) => {
  selectedProduct.value = product;
  confirmDeleteDialog.value = true;
};

// Función para eliminar producto
const deleteProduct = () => {
  if (selectedProduct.value) {
    emit("deleteProduct", selectedProduct.value);
  }
};

// Función para imprimir pedido
const printOrder = () => {
  // Implementar funcionalidad de impresión
  window.print();
};

// Métodos para actualizar
const updateService = (serviceId) => {
  emit('updateService', { orderId: pedido.value.id, serviceId })
}

const updateAddress = (addressId) => {
  emit('updateAddress', { orderId: pedido.value.id, addressId })
}

// Watchers para sincronizar con los datos del pedido
watch(() => pedido.value.service_id, (newVal) => {
  selectedService.value = newVal
}, { immediate: true })

watch(() => pedido.value.address_id, (newVal) => {
  selectedAddress.value = newVal
}, { immediate: true })

// Propiedades reactivas adicionales
const filteredProducts = ref([])

// Computed para filtrar detalles
const filteredDetails = computed(() => {
  if (!buscar.value) return details.value

  return details.value.filter(item =>
    item.fullname?.toLowerCase().includes(buscar.value.toLowerCase()) ||
    item.packaging_name?.toLowerCase().includes(buscar.value.toLowerCase())
  )
})

// Métodos para actualizar
const updatePackaging = (item, packagingId) => {
  emit('updatePackaging', { item, packagingId })
}

const updateProduct = (item, productId) => {
  emit('updateProduct', { item, productId })
}

const updateQuantity = (item) => {
  emit('updatedQuantity', item)
}

const filterProducts = (val, update) => {
  update(() => {
    if (val === '') {
      filteredProducts.value = products.value
    } else {
      const needle = val.toLowerCase()
      filteredProducts.value = products.value.filter(
        product => product.fullname.toLowerCase().indexOf(needle) > -1
      )
    }
  })
}

const addNewProduct = () => {
  emit('addProduct')
}
</script>

<style lang="scss">
// Variables
$border-radius: 12px;
$transition-speed: 0.3s;

.detail-modal {
  border-radius: $border-radius;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);

  .header-section {
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .order-number {
      font-weight: 600;
      letter-spacing: 0.5px;
    }
  }

  .content-section {
    padding: 20px;
  }

  .footer-section {
    padding: 12px 20px;
  }

  .client-info-card,
  .shipping-info-card,
  .order-info-card,
  .products-table-card {
    border-radius: 8px;
    transition: box-shadow $transition-speed;
    overflow: hidden;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
  }

  .detail-table {
    .search-input {
      .q-field__control {
        border-radius: 8px;
      }
    }

    thead tr th {
      font-weight: 600;
      background-color: #f5f5f5;
      padding: 8px;
    }

    tbody tr {
      transition: background-color $transition-speed;

      &:hover {
        background-color: rgba(0, 0, 0, 0.03);
      }
    }

    .id-chip {
      min-width: 40px;
    }

    .product-name {
      padding: 4px 0;
    }

    .quantity-input {
      width: 100px;

      .q-field__control {
        height: 36px;
      }
    }

    .update-btn {
      height: 36px;
    }
  }
}

// Estilos para modo oscuro
body.body--dark {
  .detail-modal {

    .client-info-card,
    .shipping-info-card,
    .order-info-card,
    .products-table-card {
      background-color: #1e1e1e;
      border-color: rgba(255, 255, 255, 0.1);

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }
    }

    .detail-table {
      thead tr th {
        background-color: #2d2d2d;
      }

      tbody tr {
        &:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }
      }
    }
  }
}

// Estilos para impresión
@media print {
  .detail-modal {
    width: 100% !important;
    max-width: 100% !important;
    box-shadow: none !important;

    .header-section,
    .footer-section {
      display: none !important;
    }

    .content-section {
      padding: 0 !important;
    }

    .q-table__top,
    .q-table__bottom,
    .q-table__control {
      display: none !important;
    }

    .client-info-card,
    .shipping-info-card,
    .order-info-card,
    .products-table-card {
      box-shadow: none !important;
      border: 1px solid #ddd !important;
      margin-bottom: 20px !important;
    }

    .q-btn {
      display: none !important;
    }
  }
}

.products-items {
  .product-item {
    .product-card {
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      }
    }

    .quantity-input {
      width: 100px;
    }

    .id-chip {
      min-width: 50px;
    }
  }
}
</style>
