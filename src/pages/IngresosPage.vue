<template>
  <q-page padding>
    <modal-add :modal="modal_add" :clientes="clients" :cuentas="accounts" :mode="modePago" :title="tituloModal"
      :datos="modelIngreso" :loading="loading" @close="closeModal" @save="addIngreso"></modal-add>

    <modal-caja-chica :modal="modal_caja_chica" :datos="modelCajaChica" :cuentas="accounts" :loading="loadingCajaChica"
      :balance_efectivo="balanceEfectivoPagos" @close="closeModalCajaChica" @save="addDineroCajaChica" />

    <div class="row">
      <div class="col-12">
        <q-card class="">
          <q-card-section>
            <div class="row">
              <div class="col-8">
                <p style="font-size: 20px; margin: 0px" class="text-secondary">
                  <q-icon name="mdi-cash-plus"></q-icon> INGRESOS:
                </p>
              </div>
              <div class="col-4 text-center">
                <p style="font-size: 25px; margin: 0px" class="text-secondary">
                  <q-icon name="mdi-cash-register"></q-icon>
                  <router-link to="/admin/ingresos/historialCajaChica" class="balance-link"
                    style="text-decoration: none; color: inherit;">
                    BALANCE:
                    <strong>{{ moneyFormated(balance?.saldo) }}</strong>
                    <q-tooltip class="bg-primary">
                      Ver historial de caja chica
                    </q-tooltip>
                  </router-link>
                </p>
                <p>
                  Ultima Actualizacion: hace
                  {{ timeDifference(balance?.updated_at) }}
                </p>
                <q-btn color="primary" icon="mdi-cash-plus" label="Add dinero caja chica" size="md" class="q-mt-sm"
                  @click="openCajaChicaModal" />
              </div>
            </div>
          </q-card-section>
          <q-separator></q-separator>
          <q-card-section>
            <div class="row">
              <div class="col-12">
                <div class="container-items">
                  <div class="item-dato" v-for="metodo in metodos" :key="metodo.id" @click="crearPago(metodo)">
                    <q-icon :name="metodo.icon" class="q-mb-sm" size="25px"></q-icon>
                    <p>{{ metodo.name }}</p>
                  </div>
                </div>
                <q-select outlined dense :options="metodos" label="seleccionar" bg-color="white" class="status-select"
                  clearable @update:model-value="crearPago($event)">
                  <template v-slot:prepend>
                    <q-icon name="mdi-filter-variant" color="deep-orange" />
                  </template>
                  <template v-slot:option="scope">
                    <q-item v-bind="scope.itemProps">
                      <q-item-section avatar>
                        <q-icon :name="scope.opt.icon" size="24px" color="secondary" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>{{ scope.opt.name }}</q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 q-mt-lg">
        <table-ingresos :historial="ingresos" :actualDate="date" @buscarData="getAllIncomes"></table-ingresos>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import components
import modalAdd from "src/components/Ingresos-Egresos/modalAdd.vue";
import modalCajaChica from "src/components/Ingresos-Egresos/modalCajaChica.vue";
import tableIngresos from "src/components/Ingresos-Egresos/tableIngresos.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import filter
import { moneyFormated } from "src/filterMoney";
import { dateFormate, timeDifference } from "src/filterDate";

onMounted(async () => {
  try {
    const today = new Date();
    const formattedDate = `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    date.value = formattedDate;
    Promise.all(
      getBalance(),
      getAllClients(),
      getAllAccounts(),
      getAllMetodos(),
      getAllIncomes(formattedDate),
      getBalanceEfectivoPagos(),
      getHistoryCajaChica()
    );
  } catch (e) {
    console.log(e);
  } finally {
    console.log("finish");
  }
});


let date = ref("");

let metodos = ref([]);
const getAllMetodos = async () => {
  try {
    const response = await api.get(`convertidora/typeIncomesActives`);
    if (response.status == 200 || response.status == 201) {
      metodos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let clients = ref([]);
const getAllClients = async () => {
  try {
    const response = await api.get(`convertidora/clients`);
    if (response.status == 200 || response.status == 201) {
      clients.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};
let accounts = ref([]);
//getAll
const getAllAccounts = async () => {
  try {
    const response = await api.get(`convertidora/accounts`);
    if (response.status == 200 || response.status == 201) {
      accounts.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let balance = ref(null);
const getBalance = async () => {
  try {
    const response = await api.get(`convertidora/incomeDetails/balance`);
    if (response.status == 200 || response.status == 201) {
      balance.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modePago = ref("");
const tituloModal = ref("");
const modelIngreso = reactive({
  type_income_id: null,
  client_id: null,
  account_id: null,
  amount: null,
  type_payment: "",
  reference: "",
  weight: null,
  operation_at: "",
});

const crearPago = (item) => {
  modePago.value = item.id;
  modelIngreso.type_income_id = item.id;
  tituloModal.value = item.name;
  modal_add.value = true;
};

//create income
const loading = ref(false);
const addIngreso = async () => {
  loading.value = true;
  try {
    modelIngreso.account_id =
      modelIngreso.type_payment === "Efectivo" ? null : modelIngreso.account_id;
    const response = await api.post(`convertidora/incomeDetails`, modelIngreso);
    if (response.status == 200 || response.status == 201) {
      getBalance();
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllIncomes(date.value);
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  } finally {
    loading.value = false;
  }
};

//get all incomes
let ingresos = ref([]);
//getAll
const getAllIncomes = async (date) => {
  console.log(date);
  try {
    const response = await api.get(`convertidora/incomeDetails/${date}/date`);
    if (response.status == 200 || response.status == 201) {
      ingresos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_add = ref(false);
const closeModal = () => {
  modePago.value = null;
  modelIngreso.type_income_id = null;
  modelIngreso.client_id = null;
  modelIngreso.account_id = null;
  modelIngreso.amount = null;
  modelIngreso.type_payment = "";
  modelIngreso.reference = "";
  modelIngreso.weight = null;
  modelIngreso.operation_at = "";
  modal_add.value = false;
};

// obtener balance de efectivo de pagos
let balanceEfectivoPagos = ref(null);
const getBalanceEfectivoPagos = async () => {
  try {
    const response = await api.get(`convertidora/cashBalance`);
    if (response.status == 200 || response.status == 201) {
      balanceEfectivoPagos.value = parseFloat(response.data.balance_cash);
    }
  } catch (e) {
    console.log(e);
  }
};

let modal_caja_chica = ref(false);
let modelCajaChica = reactive({
  amount: null,
  type_transaction: "",
  reference: "",
});

let loadingCajaChica = ref(false);
const openCajaChicaModal = () => {
  modal_caja_chica.value = true;
};

//agregar dinero a caja chica
const addDineroCajaChica = async () => {
  try {
    loadingCajaChica.value = true;

    const response = await api.post(`convertidora/cashBalance`, modelCajaChica);

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );

      // Actualizar balance y cerrar modal
      getBalance();
      closeModalCajaChica();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al agregar dinero a caja chica"
    );
  } finally {
    loadingCajaChica.value = false;
  }
};

const closeModalCajaChica = () => {
  modelCajaChica.amount = null;
  modelCajaChica.type_transaction = "";
  modelCajaChica.reference = "";
  modal_caja_chica.value = false;
};

//obtener historial de caja chica
let historyCajaChica = ref([]);
const getHistoryCajaChica = async () => {
  try {
    const response = await api.get(`convertidora/cashBalance/history`);
    if (response.status == 200 || response.status == 201) {
      historyCajaChica.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

</script>

<style lang="scss">
.status-select {
  display: none;

  @media (max-width: 600px) {
    display: block !important;
  }
}

.balance-link {
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: #1976d2 !important;
    text-decoration: underline !important;
  }
}

.container-items {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-around;

  @media (max-width: 600px) {
    display: none !important;
  }

  .item-dato {
    width: auto;
    padding: 10px;
    box-sizing: border-box;
    border-radius: 8px;
    text-align: center;
    cursor: pointer;
    height: auto;
    background-color: $secondary;
    color: #fff;
    font-size: 18px;
    line-height: 20px;
    transition: all 0.5s ease;

    &:hover {
      box-shadow: 0px 0px 5px 3px #777676;
      transform: translateY(-10px);
    }
  }

}
</style>
