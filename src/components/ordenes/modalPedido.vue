<template>
  <q-dialog v-model="modal" maximized>
    <q-card class="modal-pedido">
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

      <q-card-section class="content-section bg-white text-black">
        <div class="row q-col-gutter-md">
          <!-- Información del cliente -->
          <div class="col-12">
            <q-card flat bordered class="client-card">
              <q-card-section class="q-py-md">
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
                    <div class="text-caption text-grey-8">
                      <q-icon name="mdi-tag" size="16px" class="q-mr-xs" />
                      ID Cliente: {{ pedido.id_client || "No disponible" }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <q-chip :color="pedido.id_status === 1 ? 'blue' : 'green'" text-color="white" :icon="pedido.id_status === 1
                        ? 'mdi-clock-outline'
                        : 'mdi-check-circle'
                      ">
                      {{ pedido.id_status === 1 ? "Pendiente" : "Asignado" }}
                    </q-chip>
                  </div>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Layout de dos columnas para detalles y andenes -->
          <div class="col-12 col-md-7">
            <!-- Tabla de detalles del pedido -->
            <q-card flat bordered class="details-card">
              <q-card-section class="q-pa-none">
                <div class="text-subtitle1 text-weight-medium q-pa-md flex items-center">
                  <q-icon name="mdi-tag" color="secondary" size="24px" class="q-mr-sm" />
                  Detalle del pedido
                </div>
                <q-separator />

                <q-table title="" :rows="details" :columns="columns" row-key="name" :filter="buscar"
                  :rows-per-page-options="[10, 20, 40]" :pagination="{ rowsPerPage: 10 }" flat bordered
                  class="product-table">
                  <template v-slot:top>
                    <div class="row full-width q-px-md q-py-sm">
                      <div class="col-6">
                        <q-input dense outlined v-model="buscar" placeholder="Buscar producto" class="search-input">
                          <template v-slot:prepend>
                            <q-icon name="search" />
                          </template>
                          <template v-slot:append>
                            <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
                          </template>
                        </q-input>
                      </div>
                      <div class="col-6 text-right">
                        <q-chip color="purple" text-color="white">
                          {{ details.length }} productos
                        </q-chip>
                      </div>
                    </div>
                  </template>

                  <template v-slot:body-cell-product="props">
                    <q-td :props="props">
                      <div>
                        <span>{{ props.row.fullname }}</span>
                        <span v-if="props.row.exists_in_inventory === 0" class="text-red">
                          <q-icon name="mdi-alert" class="q-ml-xs" />
                          (No existe en inventario)
                        </span>
                      </div>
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
                </q-table>
              </q-card-section>
            </q-card>
          </div>

          <div class="col-12 col-md-5">
            <!-- Sección de asignación de andén -->
            <div v-if="pedido.id_status === 1">
              <q-card flat bordered class="assign-card">
                <q-card-section>
                  <div class="text-subtitle1 text-weight-medium flex items-center">
                    <q-icon name="mdi-warehouse" color="primary" size="24px" class="q-mr-sm" />
                    Asignar andén a pedido
                  </div>
                  <q-separator class="q-my-md" />

                  <div class="container">
                    <div class="anden" v-for="item of loadings" :key="item.id" :class="{ nodisponible: item.truck }"
                      @click="emit('selected', item)">
                      <div class="anden-content">
                        <img src="../../../public/icon_anden_carga.png" alt="" width="80px" />
                        <p class="anden-name">{{ item.name }}</p>
                        <q-chip :color="item.truck ? 'negative' : 'positive'" text-color="white" size="sm"
                          class="q-mt-sm">
                          {{ item.estado_anden }}
                        </q-chip>
                      </div>
                      <q-tooltip class="bg-secondary">
                        {{
                          item.truck
                            ? "Andén ocupado"
                            : "Click para asignar este andén"
                        }}
                      </q-tooltip>
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </div>

            <!-- Sección de andén asignado -->
            <div v-else>
              <q-card flat bordered class="assigned-card">
                <q-card-section>
                  <div class="text-subtitle1 text-weight-medium flex items-center">
                    <q-icon name="mdi-check-circle" color="positive" size="24px" class="q-mr-sm" />
                    Pedido Asignado
                  </div>
                  <q-separator class="q-my-md" />

                  <div class="assigned-anden">
                    <div class="anden-content text-center">
                      <q-avatar size="80px" font-size="40px" color="positive" text-color="white" icon="mdi-check" />
                      <p class="text-h6 q-mt-md">
                        Andén asignado:
                        <span class="text-weight-bold">{{
                          pedido.name_anden
                          }}</span>
                      </p>
                      <img src="../../../public/icon-anden.svg" alt="" width="100px" class="q-mt-sm" />
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="bg-white footer-section">
        <q-btn flat color="negative" icon="mdi-close" label="Cerrar" @click="emit('close')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, toRefs } from "vue";

const props = defineProps({
  modal: Boolean,
  pedido: Object,
  datos: Object,
  details: Array,
  loadings: Array,
});

const { modal, pedido, datos, details, loadings } = toRefs(props);
const emit = defineEmits(["close", "save", "updated", "selected"]);

const buscar = ref("");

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
    align: "center",
    label: "Empaque",
    field: "packaging_name",
    sortable: true,
  },
  {
    name: "product",
    align: "center",
    label: "Producto",
    field: "product",
    sortable: true,
  },
  {
    name: "quantity",
    align: "center",
    label: "Cantidad(Bultos)",
    field: "quantity",
    sortable: true,
  },
];
</script>

<style lang="scss">
// Variables
$border-radius: 12px;
$transition-speed: 0.3s;

.modal-pedido {
  border-radius: $border-radius;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  height: 100%;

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
    flex: 1;
    overflow: auto;
  }

  .footer-section {
    padding: 12px 20px;
  }

  .client-card,
  .assign-card,
  .assigned-card,
  .details-card {
    border-radius: 8px;
    transition: box-shadow $transition-speed;
    overflow: hidden;
    height: 100%;

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
  }

  .product-table {
    height: calc(100vh - 300px);

    .q-table__middle {
      max-height: calc(100vh - 400px);
      overflow: auto;
    }
  }

  // Contenedor de andenes
  .container {
    width: 100%;
    height: auto;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 15px;
    gap: 15px;
    max-height: calc(100vh - 300px);
    overflow-y: auto;
    padding-right: 10px;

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

    &::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }

    .anden {
      width: calc(50% - 8px);
      height: auto;
      cursor: pointer;
      text-align: center;
      padding: 12px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform $transition-speed, box-shadow $transition-speed;
      border: 2px solid #e0e0e0;
      margin-bottom: 10px;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
        border-color: $secondary;
      }

      .anden-content {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .anden-name {
        margin: 10px 0 0;
        font-weight: 600;
        color: $secondary;
      }

      p {
        margin: 0;
      }
    }

    .nodisponible {
      pointer-events: none;
      opacity: 0.5;
      background-color: #f5f5f5;
    }
  }

  // Andén asignado
  .assigned-anden {
    display: flex;
    justify-content: center;
    padding: 20px 0;
  }

  // Estilos para la tabla
  .search-input {
    .q-field__control {
      border-radius: 8px;
    }
  }

  .q-table {
    thead tr th {
      font-weight: 600;
      background-color: $secondary;
      padding: 8px;
      position: sticky;
      top: 0;
      z-index: 1;
    }

    tbody tr {
      transition: background-color $transition-speed;

      &:hover {
        background-color: rgba(0, 0, 0, 0.03);
      }
    }
  }
}

// Estilos para modo oscuro
body.body--dark {
  .modal-pedido {

    .client-card,
    .assign-card,
    .assigned-card,
    .details-card {
      background-color: #1e1e1e;
      border-color: rgba(255, 255, 255, 0.1);

      &:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }
    }

    .container {
      .anden {
        background-color: #2d2d2d;
        border-color: #3d3d3d;

        &:hover {
          border-color: $secondary;
        }
      }

      .nodisponible {
        background-color: #252525;
      }
    }

    .q-table {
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

// Media queries para ajustar el diseño en diferentes tamaños de pantalla
@media (max-width: 1023px) {
  .modal-pedido {
    .container {
      .anden {
        width: 100%;
      }
    }
  }
}

@media (min-width: 1024px) and (max-width: 1439px) {
  .modal-pedido {
    .container {
      .anden {
        width: calc(50% - 8px);
      }
    }
  }
}

@media (min-width: 1440px) {
  .modal-pedido {
    .container {
      .anden {
        width: calc(33.33% - 10px);
      }
    }
  }
}
</style>
