<template>
  <q-page padding>
    <q-dialog v-model="modal_add_bank">
      <q-card style="width: 500px; max-width: 90vw">
        <q-card-section class="bg-secondary text-white flex justify-between">
          <div class="text-h6">{{ title }}</div>
          <q-btn flat round icon="mdi-close" @click="closeModal()"></q-btn>
        </q-card-section>

        <q-separator />

        <q-card-section style="max-height: 70vh" class="scroll bg-white text-black">
          <div class="row">
            <div class="col-12">
              <q-input class="q-mb-md" outlined label="" v-model="modelAccount.name">
                <template v-slot:label>
                  <q-icon name="mdi-bank" color="secondary" size="24px" />
                  Nombre de Banco:
                </template>
              </q-input>
              <q-input class="q-mb-md" outlined label="" v-model="modelAccount.account_number">
                <template v-slot:label>
                  <q-icon name="mdi-email" color="secondary" size="24px" />
                  Numero de cuenta(opcional):
                </template>
              </q-input>
              <div class="q-gutter-sm q-mt-md">
                <p>Selecciona Estatus:</p>
                <q-radio :val="1" label="Activo" v-model="modelAccount.status" />
                <q-radio :val="0" label="Inactivo" v-model="modelAccount.status" />
              </div>
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right" class="bg-white">
          <q-btn flat label="Cancelar" color="negative" @click="closeModal()" />
          <q-btn label="CREAR" color="secondary" v-if="action === 'add'" @click="createNewAccount()" />
          <q-btn label="editar" color="warning" v-else @click="updatedAccount()" />
        </q-card-actions>
      </q-card>
    </q-dialog>
    <div class="row">
      <div class="col-12">
        <q-table title="Pedidos" :rows="accounts" :columns="columns" row-key="index" :rows-per-page-options="[20, 40]">
          <template v-slot:top="">
            <div class="col-4 q-table__title">
              Cuentas de Banco
              <q-icon name="mdi-bank" color="primary" size="32px" />
            </div>

            <q-space />
            <q-btn color="primary" icon-right="add_circle_outline" label="Crear Cuenta nueva" @click="addAccount()" />
          </template>
          <template v-slot:body-cell-act="props">
            <q-td :props="props">
              <div>
                <q-chip outline :color="props.row.active ? 'green-7' : 'negative'" text-color="white"
                  :icon="props.row.active ? 'mdi-check-circle' : 'warning'">
                  <span v-if="props.row.active">Activo</span>
                  <span v-else>Inactivo</span>
                </q-chip>
                <q-toggle checked-icon="check" v-model="props.row.active" color="green" clickeable
                  @click="cambiarEstatus(props.row)" unchecked-icon="clear" />
              </div>
            </q-td>
          </template>
          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div>
                <q-btn flat round color="amber" icon="edit" @click="editedItem(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    editar cuenta
                  </q-tooltip>
                </q-btn>
              </div>
            </q-td>
          </template>
        </q-table>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore()

const columns = [
  { name: "id", label: "ID", field: "id" },
  {
    name: "name",
    align: "center",
    label: "Banco",
    field: "name",
    sortable: true,
  },
  {
    name: "account_number",
    align: "center",
    label: "N° de cuenta",
    field: "account_number",
    sortable: true,
  },
  {
    name: "act",
    align: "center",
    label: "Estatus",
    field: "act",
    sortable: true,
  },
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(() => {
  getAllAccounts();
});

let accounts = ref([]);
let modelAccount = reactive({
  name: "",
  account_number: "",
  status: 1,
});
const modal_add_bank = ref(false);
//getAll
const getAllAccounts = async () => {
  try {
    const response = await api.get(`convertidora/accounts`);
    if (response.status == 200 || response.status == 201) {
      accounts.value = response.data.map((item) => {
        item.active = item.status === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const title = computed(() => {
  return action.value === "add"
    ? "Crear cuenta de banco"
    : "Editar cuenta de banco";
});
const action = ref("");
//active modal to add account
const addAccount = () => {
  action.value = "add";
  modal_add_bank.value = true;
};

//create
const createNewAccount = async () => {
  try {
    const response = await api.post(`convertidora/accounts`, modelAccount);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllAccounts();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const idAccount = ref(null);
//select account for edit
const editedItem = (item) => {
  idAccount.value = item.id;
  modelAccount.name = item.name;
  modelAccount.account_number = item.account_number;
  modelAccount.status = item.status;
  action.value = "edit";
  modal_add_bank.value = true;
};

//update account
const updatedAccount = async () => {
  try {
    const response = await api.put(
      `convertidora/accounts/${idAccount.value}`,
      modelAccount
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllAccounts();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

//close modal
const closeModal = () => {
  modelAccount.name = "";
  modelAccount.account_number = "";
  modelAccount.status = 1;
  action.value = "";
  modal_add_bank.value = false;
};
</script>

<style></style>
