<template>
  <div class="section orders_user">
    <div class="header-section">
      <h5 class="section-title">
        <q-icon name="mdi-clipboard-text-outline" size="24px" class="q-mr-sm" />
        Pedidos
      </h5>
      <q-badge color="secondary" rounded>
        {{ orders ? orders.length : 0 }}
      </q-badge>
    </div>

    <div class="orders-table-container">
      <q-table
        class="orders-table"
        :rows="orders || []"
        :columns="columns"
        row-key="id"
        :rows-per-page-options="[10, 20, 0]"
        :pagination="{ rowsPerPage: 10 }"
        flat
        bordered
        v-if="orders && orders.length > 0"
      >
        <template v-slot:body-cell-date="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-calendar"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span>{{ dateFormate(props.row.created_at) }}</span>
            </div>
          </q-td>
        </template>

        <template v-slot:body-cell-num_order="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-pound"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span class="text-weight-medium">{{ props.row.num_order }}</span>
            </div>
          </q-td>
        </template>

        <template v-slot:body-cell-monto="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-cash"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span class="text-weight-bold">
                {{ moneyFormated(props.row.total_pagar) }}
              </span>
            </div>
          </q-td>
        </template>

        <template v-slot:body-cell-print="props">
          <q-td :props="props" class="text-center">
            <a
              :href="`${API_URL}convertidora/reports/orderReport/${props.row.id}`"
              target="_blank"
            >
              <q-btn flat round color="secondary" icon="mdi-printer" size="sm">
                <q-tooltip
                  class="bg-amber text-black shadow-4"
                  :offset="[10, 10]"
                >
                  Imprimir Orden
                </q-tooltip>
              </q-btn>
            </a>
          </q-td>
        </template>

        <template v-slot:no-data>
          <div class="full-width row flex-center q-pa-md text-grey-7">
            <q-icon
              name="mdi-alert-circle-outline"
              size="24px"
              class="q-mr-sm"
            />
            No hay pedidos disponibles
          </div>
        </template>
      </q-table>

      <div v-else class="no-data-container">
        <q-icon name="mdi-clipboard-text-outline" size="48px" color="grey-5" />
        <p class="no-data-text">No hay pedidos disponibles</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, toRefs, ref } from "vue";

onMounted(() => {
  API_URL.value = process.env.API_URL;
});

//filters
import { dateFormate } from "../../filterDate";
import { moneyFormated } from "src/filterMoney";

const props = defineProps({
  orders: Array,
});

const API_URL = ref("");

const { orders } = toRefs(props);

const columns = [
  {
    name: "date",
    align: "left",
    label: "Fecha",
    field: "date",
    sortable: true,
  },
  {
    name: "num_order",
    align: "left",
    label: "Folio",
    field: "num_order",
    sortable: true,
  },
  {
    name: "monto",
    align: "left",
    label: "Monto",
    field: "monto",
    sortable: true,
  },
  {
    name: "print",
    align: "center",
    label: "Imprimir",
    field: "print",
    sortable: false,
  },
];
</script>

<style lang="scss" scoped>
.orders_user {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;

  .header-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .section-title {
      display: flex;
      align-items: center;
      margin: 0;
      font-size: 18px;
      font-weight: 500;
      color: $secondary;
    }
  }

  .orders-table-container {
    flex: 1;
    overflow: hidden;

    .orders-table {
      height: 100%;

      :deep(.q-table__top),
      :deep(.q-table__bottom) {
        padding: 8px 16px;
      }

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

      .cell-content {
        display: flex;
        align-items: center;
      }
    }

    .no-data-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 32px;

      .no-data-text {
        margin-top: 16px;
        color: $grey-7;
        font-size: 16px;
      }
    }
  }
}

// Modo oscuro
:deep(.body--dark) {
  .orders_user {
    background-color: #1e1e1e;

    .header-section {
      .section-title {
        color: $primary;
      }
    }

    .orders-table-container {
      .orders-table {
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
