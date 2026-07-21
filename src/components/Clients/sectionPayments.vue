<template>
  <div class="section pays_user">
    <div class="header-section">
      <h5 class="section-title">
        <q-icon name="mdi-cash-multiple" size="24px" class="q-mr-sm" />
        Pagos
      </h5>
      <q-badge color="secondary" rounded>
        {{ pagos ? pagos.length : 0 }}
      </q-badge>
    </div>

    <div class="payments-table-container">
      <q-table
        class="payments-table"
        :rows="pagos || []"
        :columns="columns"
        row-key="id"
        :rows-per-page-options="[10, 20, 0]"
        :pagination="{ rowsPerPage: 10 }"
        flat
        bordered
        v-if="pagos && pagos.length > 0"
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

        <template v-slot:body-cell-type_payment="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-credit-card-outline"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span>{{ props.row.type_payment }}</span>
            </div>
          </q-td>
        </template>

        <template v-slot:body-cell-reference="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-pound-box"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span>{{ props.row.reference || "N/A" }}</span>
            </div>
          </q-td>
        </template>

        <template v-slot:body-cell-name_bank="props">
          <q-td :props="props">
            <div class="cell-content">
              <q-icon
                name="mdi-bank"
                size="18px"
                class="q-mr-xs text-secondary"
              />
              <span>{{ props.row.name_bank || "N/A" }}</span>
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
                {{ moneyFormated(props.row.amount) }}
              </span>
            </div>
          </q-td>
        </template>

        <template v-slot:no-data>
          <div class="full-width row flex-center q-pa-md text-grey-7">
            <q-icon
              name="mdi-alert-circle-outline"
              size="24px"
              class="q-mr-sm"
            />
            No hay pagos disponibles
          </div>
        </template>
      </q-table>

      <div v-else class="no-data-container">
        <q-icon name="mdi-cash-multiple" size="48px" color="grey-5" />
        <p class="no-data-text">No hay pagos disponibles</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from "vue";

//filters
import { dateFormate } from "../../filterDate";
import { moneyFormated } from "src/filterMoney";

const props = defineProps({
  pagos: Array,
});

const { pagos } = toRefs(props);

const columns = [
  {
    name: "date",
    align: "left",
    label: "Fecha",
    field: "date",
    sortable: true,
  },
  {
    name: "type_payment",
    align: "left",
    label: "Método",
    field: "type_payment",
    sortable: true,
  },
  {
    name: "reference",
    align: "left",
    label: "Referencia",
    field: "reference",
    sortable: true,
  },
  {
    name: "name_bank",
    align: "left",
    label: "Cuenta",
    field: "name_bank",
    sortable: true,
  },
  {
    name: "monto",
    align: "left",
    label: "Monto",
    field: "monto",
    sortable: true,
  },
];
</script>

<style lang="scss" scoped>
.pays_user {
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
      font-size: 1.5rem;
    }
  }

  .payments-table-container {
    flex: 1;
    overflow: auto;

    .payments-table {
      width: 100%;
    }
  }

  .no-data-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;

    .no-data-text {
      margin-top: 16px;
      font-size: 1.2rem;
      color: #666;
    }
  }
}
</style>
