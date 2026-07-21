<template>
  <q-page padding>
    <modal-add-egreso :modal="modal_add" :clientes="clients" :cuentas="accounts" :mode="modePago" :title="tituloModal"
      :datos="modelData" @close="closeModal" @save="crearEgreso"></modal-add-egreso>

    <div class="row">
      <div class="col-12">
        <q-card class="">
          <q-card-section>
            <div class="row">
              <div class="col-8">
                <p style="font-size: 20px; margin: 0px" class="text-secondary">
                  <q-icon name="mdi-cash-minus"></q-icon> EGRESOS/GASTOS:
                </p>
              </div>
              <div class="col-4 text-center">
                <p style="font-size: 25px; margin: 0px" class="text-secondary">
                  <q-icon name="mdi-cash-register"></q-icon> BALANCE:
                  <strong>{{ moneyFormated(balance?.saldo) }}</strong>
                </p>
              </div>
            </div>
          </q-card-section>
          <q-separator></q-separator>
          <q-card-section>
            <div class="row">
              <div class="col-12">
                <div class="container-items">
                  <div class="item-dato" v-for="metodo in metodos" :key="metodo.id" @click="crearPago(metodo)">
                    <q-icon :name="metodo.icon" class="q-mb-sm icon-card" size="25px"></q-icon>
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
        <table-egresos :historial="egresos" :actualDate="date" @buscarData="getAllDischarge"></table-egresos>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import components
import modalAddEgreso from "src/components/Ingresos-Egresos/modalAddEgreso.vue";
import tableEgresos from "src/components/Ingresos-Egresos/tableEgresos.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import filters
import { moneyFormated } from "src/filterMoney";

onMounted(async () => {
  try {
    const today = new Date();
    const formattedDate = `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    date.value = formattedDate;
    Promise.all(
      getBalance(),
      getAllMetodos(),
      getAllAccounts(),
      getAllDischarge(date.value)
    );
  } catch (e) {
    console.log(e);
  } finally {
    console.log("finish");
  }
});

const date = ref("");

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

const modePago = ref("");
const tituloModal = ref("");
let modelData = reactive({
  type_discharge_id: null,
  type_payment: "",
  account_id: null,
  amount: null,
  client_id: null,
  reference: "",
  operation_at: "",
});

let metodos = ref([]);
const getAllMetodos = async () => {
  try {
    const response = await api.get(`convertidora/typeDischarge`);
    if (response.status == 200 || response.status == 201) {
      metodos.value = response.data;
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

const crearPago = (item) => {
  modePago.value = item.id;
  modelData.type_discharge_id = item.id;
  tituloModal.value = item.name;
  modal_add.value = true;
};

let loading = ref(false);
const crearEgreso = async () => {
  loading.value = true;
  try {
    modelData.account_id =
      modelData.type_payment === "Efectivo" ? null : modelData.account_id;
    const response = await api.post(`convertidora/dischargeDetails`, modelData);
    if (response.status == 200 || response.status == 201) {
      getBalance();
      getAllDischarge(date.value);
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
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
let egresos = ref([]);
//getAll
const getAllDischarge = async (date) => {
  console.log(date);
  try {
    const response = await api.get(
      `convertidora/dischargeDetails/${date}/date`
    );
    if (response.status == 200 || response.status == 201) {
      egresos.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_add = ref(false);
const closeModal = () => {
  modePago.value = null;
  modelData.type_discharge_id = null;
  modelData.type_payment = "";
  modelData.account_id = null;
  modelData.amount = null;
  modelData.reference = "";
  modelData.operation_at = "";
  modelData.client_id = null;
  modal_add.value = false;
};
</script>

<style lang="scss">
.status-select {
  display: none;

  @media (max-width: 600px) {
    display: block !important;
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
    display: flex;

    .icon-card {
      width: 25%;
    }

    p {
      width: 75%;
      margin: 0;
    }

    &:hover {
      box-shadow: 0px 0px 5px 3px #777676;
      transform: translateY(-10px);
    }
  }
}
</style>
