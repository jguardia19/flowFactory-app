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
          <div class="col-12 col-md-6">
            <q-card flat bordered class="client-info-card">
              <q-card-section class="q-py-sm">
                <div class="text-subtitle1 text-weight-medium flex items-center">
                  <q-icon name="mdi-account" color="secondary" size="24px" class="q-mr-sm" />
                  Información del cliente
                </div>
                <q-separator class="q-my-sm" />
                <div class="row items-center">
                  <div class="col-auto">
                    <q-avatar color="secondary" text-color="white" size="42px">
                      {{ pedido.nameClient ? pedido.nameClient[0].toUpperCase() : "C" }}
                    </q-avatar>
                  </div>
                  <div class="col">
                    <div class="text-body1 text-weight-medium">{{ pedido.nameClient }}</div>
                    <div class="text-caption text-grey-6">Cliente ID: {{ pedido.client_id }}</div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Información de envío -->
          <div class="col-12 col-md-6">
            <q-card flat bordered class="shipping-info-card">
              <q-card-section class="q-py-sm">
                <div class="text-subtitle1 text-weight-medium flex items-center">
                  <q-icon name="mdi-truck" color="secondary" size="24px" class="q-mr-sm" />
                  Información de envío
                </div>
                <q-separator class="q-my-sm" />
                <div class="row q-col-gutter-sm">
                  <div class="col-6">
                    <div class="text-caption text-grey-8">Transporte</div>
                    <div class="text-body1">{{ pedido.transport }}</div>
                  </div>
                  <div class="col-6">
                    <div class="text-caption text-grey-8">Tipo de camión</div>
                    <div class="text-body1">{{ pedido.truck }}</div>
                  </div>
                  <div class="col-12">
                    <div class="text-caption text-grey-8">Dirección</div>
                    <div class="text-body1">{{ pedido.address }}</div>
                    <div class="text-caption text-grey-6">
                      {{ pedido.city }}, {{ pedido.state }} - {{ pedido.codigo_postal }}
                    </div>
                    <div class="text-caption text-grey-6" v-if="pedido.reference">
                      Ref: {{ pedido.reference }}
                    </div>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Información del pedido -->
          <div class="col-12">
            <q-card flat bordered class="order-info-card">
              <q-card-section class="q-py-sm">
                <div class="text-subtitle1 text-weight-medium flex items-center">
                  <q-icon name="mdi-information-outline" color="secondary" size="24px" class="q-mr-sm" />
                  Información del pedido
                </div>
                <q-separator class="q-my-sm" />
                <div class="row q-col-gutter-sm">
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Fecha de creación</div>
                    <div class="text-body1">
                      <q-icon name="mdi-calendar" size="16px" color="grey-7" class="q-mr-xs" />
                      {{ formatDate(pedido.created_at) }}
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Vendedor</div>
                    <div class="text-body1">{{ pedido.name_seller }} {{ pedido.lastname_seller }}</div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Estado</div>
                    <div class="text-body1">
                      <q-chip color="orange" text-color="white" size="sm">
                        {{ pedido.order_status }}
                      </q-chip>
                    </div>
                  </div>
                  <div class="col-3">
                    <div class="text-caption text-grey-8">Prioridad</div>
                    <div class="text-body1">
                      <q-chip :color="pedido.priority > 0 ? 'red' : 'grey'" text-color="white" size="sm">
                        {{ pedido.priority > 0 ? 'Alta' : 'Normal' }}
                      </q-chip>
                    </div>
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

                <!-- Tabla de productos -->
                <q-table :rows="filteredDetails" :columns="columns" row-key="id" :rows-per-page-options="[10, 20, 40]"
                  :pagination="{ rowsPerPage: 10 }" flat bordered class="product-table">
                  <template v-slot:body-cell-code="props">
                    <q-td :props="props">
                      <q-chip color="primary" text-color="white" size="sm">
                        {{ props.value }}
                      </q-chip>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-price="props">
                    <q-td :props="props">
                      <span class="text-weight-bold text-green-7">
                        ${{ parseFloat(props.value).toFixed(2) }}
                      </span>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-total="props">
                    <q-td :props="props">
                      <span class="text-weight-bold text-primary">
                        ${{ (parseFloat(props.row.price) * parseInt(props.row.quantity)).toFixed(2) }}
                      </span>
                    </q-td>
                  </template>
                </q-table>

                <!-- Total del pedido -->
                <div class="q-pa-md bg-grey-1">
                  <div class="row justify-end">
                    <div class="col-auto">
                      <div class="text-h6 text-weight-bold text-primary">
                        Total: ${{ calcularTotal.toFixed(2) }}
                      </div>
                    </div>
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
        <q-btn color="secondary" icon="mdi-pencil" label="Editar Pedido" @click="editOrder" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed } from "vue";
import { date } from "quasar";

const props = defineProps({
  modal: Boolean,
  pedido: Object,
  details: Array,
});

const { modal, pedido, details } = toRefs(props);
const emit = defineEmits(["close", "edit"]);

const buscar = ref("");

// Columnas de la tabla
const columns = [
  {
    name: 'code',
    required: true,
    label: 'Código',
    align: 'left',
    field: 'code',
    sortable: true
  },
  {
    name: 'product_name',
    align: 'left',
    label: 'Producto',
    field: 'product_name',
    sortable: true
  },
  {
    name: 'packaging_name',
    align: 'left',
    label: 'Empaque',
    field: 'packaging_name',
    sortable: true
  },
  {
    name: 'quantity',
    align: 'center',
    label: 'Cantidad',
    field: 'quantity',
    sortable: true
  },
  {
    name: 'price',
    align: 'right',
    label: 'Precio Unit.',
    field: 'price',
    sortable: true
  },
  {
    name: 'total',
    align: 'right',
    label: 'Total',
    field: row => parseFloat(row.price) * parseInt(row.quantity),
    sortable: true
  }
];

// Computed para filtrar detalles
const filteredDetails = computed(() => {
  if (!buscar.value) return details.value || [];

  return (details.value || []).filter(item =>
    item.product_name?.toLowerCase().includes(buscar.value.toLowerCase()) ||
    item.code?.toLowerCase().includes(buscar.value.toLowerCase()) ||
    item.packaging_name?.toLowerCase().includes(buscar.value.toLowerCase())
  );
});

// Calcular total del pedido
const calcularTotal = computed(() => {
  if (!details.value || details.value.length === 0) return 0;

  return details.value.reduce((total, item) => {
    return total + (parseFloat(item.price || 0) * parseInt(item.quantity || 0));
  }, 0);
});

// Función para formatear fecha
const formatDate = (dateString) => {
  if (!dateString) return 'Sin fecha';
  return date.formatDate(dateString, 'DD/MM/YYYY HH:mm');
};

// Función para imprimir pedido
const printOrder = () => {
  window.print();
};

// Función para editar pedido
const editOrder = () => {
  emit('edit', pedido.value);
};
</script>

<style lang="scss" scoped>
.detail-modal {
  border-radius: 12px;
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
    transition: box-shadow 0.3s ease;
    overflow: hidden;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
  }

  .product-table {
    :deep(th) {
      font-weight: 500;
      color: white;
      background-color: var(--q-secondary);
    }

    :deep(td) {
      padding: 8px 16px;
    }

    :deep(tbody tr:nth-child(even)) {
      background-color: rgba(var(--q-secondary-rgb), 0.03);
    }

    :deep(tbody tr:hover) {
      background-color: rgba(var(--q-primary-rgb), 0.05);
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
</style>
