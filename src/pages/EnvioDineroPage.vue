<template>
  <q-page padding id="envioDinero">
    <modal-envio-dinero :modal="modal_envio" :datos="modelData" @close="closeModal"
      @save="sendCash"></modal-envio-dinero>

    <div class="row header-data">
      <div class="col-12 text-right">
        <q-btn label="Enviar divisas" icon-right="mdi-plus-circle" color="primary" @click="addDivisa()"></q-btn>
      </div>
    </div>

    <div class="row" id="datos">
      <div class="col-12">
        <table-envio-dinero :historial="history"></table-envio-dinero>
      </div>
    </div>

    <div class="footer-balance">
      <p class="balance">
        Balance: {{ moneyFormated(balance?.balance_pendiente) }}
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { onMounted, reactive, ref } from "vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalEnvioDinero from "src/components/EnvioDinero/modalEnvioDinero.vue";
import tableEnvioDinero from "src/components/EnvioDinero/tableEnvioDinero.vue";

//import filter
import { moneyFormated } from "src/filterMoney";

onMounted(() => {
  getAllData();
  getAllBalance();
});
//get history
let history = ref([]);
const getAllData = async () => {
  try {
    const response = await api.get(`convertidora/sendCash`);
    if (response.status == 200 || response.status == 201) {
      history.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let balance = ref(null);
const getAllBalance = async () => {
  try {
    const response = await api.get(`convertidora/balanceCash`);
    if (response.status == 200 || response.status == 201) {
      balance.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const addDivisa = () => {
  modal_envio.value = true;
};

const modal_envio = ref(false);
let modelData = reactive({
  type_movement: 1,
  client: "",
  bank: "",
  amount: 0,
  transaction: "",
  reference: "",
  operation_at: ""
});

//create
const sendCash = async () => {
  try {
    const response = await api.post(`convertidora/sendCash`, modelData);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllBalance();
      getAllData();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const closeModal = () => {
  modelData.type_movement = 1;
  modelData.bank = "";
  modelData.amount = 0;
  modelData.transaction = "";
  modelData.reference = "";
  modelData.operation_at = "";
  modal_envio.value = false;
};
</script>

<style lang="scss">
#envioDinero {
  height: 90vh !important;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  #datos,
  .footer-balance {
    background-color: #fff;
    border-radius: 10px;
    padding: 10px;
    box-sizing: border-box;
  }

  .header-data {
    height: 5vh;
  }

  #datos {
    height: 70vh;
    overflow-y: scroll;
  }

  .footer-balance {
    position: relative;
    width: 100%;
    height: 12vh;

    .balance {
      position: absolute;
      font-size: 30px;
      font-weight: 800;
      color: $secondary;
      right: 15px;
      top: 30px;
    }
  }
}
</style>
