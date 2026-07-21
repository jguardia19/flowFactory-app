<template>
  <q-dialog v-model="modal">
    <q-card class="modal-detalle-orden" style="width: 1000px; max-width: 90vw">
      <q-card-section class="bg-secondary text-white header-section">
        <div class="text-h6 flex items-center">
          <q-icon
            name="mdi-clipboard-text-outline"
            size="24px"
            class="q-mr-sm"
          />
          Detalle de orden:
          <span class="order-number q-ml-sm">{{ numOrder }}</span>
        </div>
        <q-btn flat round icon="mdi-close" @click="emit('close')" size="md">
          <q-tooltip>Cerrar</q-tooltip>
        </q-btn>
      </q-card-section>

      <q-separator />

      <q-card-section class="content-section">
        <div class="row q-col-gutter-md">
          <!-- Tabla de detalles del pedido -->
          <div class="col-12">
            <q-card flat bordered class="details-card">
              <q-card-section class="q-pa-none">
                <div
                  class="text-subtitle1 text-weight-medium q-pa-md flex items-center"
                >
                  <q-icon
                    name="mdi-tag"
                    color="secondary"
                    size="24px"
                    class="q-mr-sm"
                  />
                  Detalle del pedido
                </div>
                <q-separator />

                <q-table
                  :rows="detalles"
                  :columns="columns"
                  row-key="id"
                  :filter="buscar"
                  :rows-per-page-options="[10, 20, 40]"
                  :pagination="{ rowsPerPage: 10 }"
                  flat
                  bordered
                  class="product-table"
                >
                  <template v-slot:top>
                    <div class="row full-width q-px-md q-py-sm">
                      <div class="col-6">
                        <q-input
                          dense
                          outlined
                          v-model="buscar"
                          placeholder="Buscar producto"
                          class="search-input"
                        >
                          <template v-slot:prepend>
                            <q-icon name="search" />
                          </template>
                          <template v-slot:append>
                            <q-icon
                              v-if="buscar !== ''"
                              name="close"
                              @click="buscar = ''"
                              class="cursor-pointer"
                            />
                          </template>
                        </q-input>
                      </div>
                      <div class="col-6 text-right">
                        <q-chip color="purple" text-color="white">
                          {{ detalles.length }} productos
                        </q-chip>
                      </div>
                    </div>
                  </template>

                  <template v-slot:body-cell-code="props">
                    <q-td :props="props">
                      <div class="flex items-center">
                        <q-icon
                          name="mdi-barcode"
                          size="18px"
                          color="secondary"
                          class="q-mr-xs"
                        />
                        {{ props.value }}
                      </div>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-product_name="props">
                    <q-td :props="props">
                      <div class="flex items-center">
                        <q-icon
                          name="mdi-cube"
                          size="18px"
                          color="secondary"
                          class="q-mr-xs"
                        />
                        {{ props.value }}
                        <span
                          v-if="props.row.exists_in_inventory === 0"
                          class="text-negative q-ml-sm"
                        >
                          <q-icon name="mdi-alert-circle" size="16px" />
                          No disponible
                        </span>
                      </div>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-packaging_name="props">
                    <q-td :props="props">
                      <div class="flex items-center">
                        <q-icon
                          name="mdi-package-variant"
                          size="18px"
                          color="secondary"
                          class="q-mr-xs"
                        />
                        {{ props.value }}
                      </div>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-quantity="props">
                    <q-td :props="props">
                      <div class="flex items-center">
                        <q-icon
                          name="mdi-numeric"
                          size="18px"
                          color="secondary"
                          class="q-mr-xs"
                        />
                        {{ props.value }} bultos
                      </div>
                    </q-td>
                  </template>

                  <template v-slot:body-cell-inventory_status="props">
                    <q-td :props="props">
                      <q-chip
                        :color="
                          props.row.exists_in_inventory === 1
                            ? 'positive'
                            : 'negative'
                        "
                        text-color="white"
                        dense
                      >
                        <q-icon
                          :name="
                            props.row.exists_in_inventory === 1
                              ? 'mdi-check-circle'
                              : 'mdi-alert-circle'
                          "
                          left
                        />
                        {{ props.value }}
                      </q-chip>
                    </q-td>
                  </template>

                  <template v-slot:no-data>
                    <div class="full-width row flex-center q-pa-md">
                      <div class="text-center">
                        <q-icon name="mdi-tag-off" size="40px" color="grey-5" />
                        <div class="text-subtitle1 text-grey-8 q-mt-sm">
                          No hay productos
                        </div>
                        <div class="text-caption text-grey-7">
                          Este pedido no tiene productos o no se encontraron
                          coincidencias
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-slot:bottom>
                    <div class="q-pa-md row items-center justify-end">
                      <div class="text-subtitle1 text-weight-medium">
                        <q-input
                          outlined
                          label="Sello"
                          style="width: 300px"
                          v-model="sello"
                        >
                          <template v-slot:prepend>
                            <q-icon
                              name="mdi-barcode"
                              size="18px"
                              color="secondary"
                              class="q-mr-xs"
                            />
                          </template>
                        </q-input>
                      </div>
                    </div>
                  </template>
                </q-table>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white q-pa-md">
        <q-btn
          flat
          label="Cancelar"
          color="negative"
          icon="mdi-close"
          v-close-popup
          @click="emit('close')"
        />
        <q-btn
          label="Procesar Orden"
          color="secondary"
          icon="mdi-check-circle"
          @click="procesarOrden()"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs, computed } from "vue";

const props = defineProps({
  modal: Boolean,
  numOrder: String,
  detalles: Array,
});

const { modal, numOrder, detalles } = toRefs(props);
const emit = defineEmits(["close", "procesar"]);

const buscar = ref("");
const sello = ref("");

// Calcular el total de la orden
const calcularTotal = computed(() => {
  if (!detalles.value || detalles.value.length === 0) {
    return 0;
  }

  return detalles.value.reduce((total, item) => {
    return total + parseFloat(item.price) * parseInt(item.quantity);
  }, 0);
});

const procesarOrden = () => {
  emit("procesar", sello.value);
  sello.value = "";
};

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
    name: "color",
    align: "left",
    label: "Color",
    field: "color",
    sortable: true,
  },
  {
    name: "quantity",
    align: "center",
    label: "Cantidad",
    field: "quantity",
    sortable: true,
  },
];
</script>

<style lang="scss" scoped>
.modal-detalle-orden {
  border-radius: 12px;
  overflow: hidden;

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
    background-color: #f5f7fa;
  }

  .details-card {
    border-radius: 8px;
    background-color: white;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    overflow: hidden;

    .product-table {
      :deep(th) {
        font-weight: 500;
        color: white;
        background-color: $secondary;
      }

      :deep(td) {
        padding: 8px 16px;
      }

      :deep(tbody tr:nth-child(even)) {
        background-color: rgba($secondary, 0.03);
      }

      :deep(tbody tr:hover) {
        background-color: rgba($primary, 0.05);
      }
    }
  }
}

// Modo oscuro
:deep(.body--dark) {
  .modal-detalle-orden {
    .content-section {
      background-color: #121212;
    }

    .details-card {
      background-color: #1e1e1e;

      .product-table {
        :deep(th) {
          background-color: #2c2c2c;
        }

        :deep(tbody tr:nth-child(even)) {
          background-color: rgba(255, 255, 255, 0.03);
        }

        :deep(tbody tr:hover) {
          background-color: rgba($primary, 0.1);
        }
      }
    }
  }
}
</style>

