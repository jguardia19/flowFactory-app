<template>
  <q-page padding>
    <modal-add-clients :modal="modal_add_client" :datos="modelAddClient" :clients="clientes" :vendedor="seller"
      @close="closeModalAddClient" @save="addClienteVendedor" @remove="removeCliente" />

    <modal-add-vendedor :modal="modal_vendedor" :datos="modelVendedor" :title="titleModal" :action="accion"
      @close="closeModalVendedor" @save="createNewUser" />

    <modal-confirm-change-status-seller :modal="modal_confirm_status" :vendedor="vendedor"
      @close="closeModalConfirmStatus" @confirm="confirmUpdateStatus" />

    <!-- Header con estadísticas -->
    <div class="row q-mb-md">
      <div class="col-12 col-md-6">
        <h5 class="text-h5 q-mt-none q-mb-sm text-weight-bold">
          <q-icon name="mdi-account-group" color="primary" size="32px" class="q-mr-sm" />
          Gestión de Vendedores
        </h5>
        <p class="text-subtitle1 q-mt-none text-grey-8">
          Administra tu equipo de ventas y asigna clientes
        </p>
      </div>
      <div class="col-12 col-md-6 flex justify-end items-center">
        <q-btn color="primary" icon-right="mdi-account-plus" label="Crear Vendedor" class="q-px-md"
          @click="addVendedor()" />
      </div>
    </div>

    <!-- Tarjeta principal -->
    <q-card class="vendedores-card">
      <q-card-section class="q-pa-none">
        <!-- Barra de búsqueda y filtros -->
        <div class="row q-pa-md bg-grey-2">
          <div class="col-12 col-md-4">
            <q-input label="Buscar vendedor" outlined dense v-model="buscar" bg-color="white" class="search-input">
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
              <template v-slot:append>
                <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-8 flex justify-end items-center">
            <q-chip color="primary" text-color="white" class="q-ml-sm">
              {{ vendedores.length }} vendedores
            </q-chip>
          </div>
        </div>

        <!-- Tabla de vendedores -->
        <q-table :rows="vendedores" :columns="columns" row-key="userId" :filter="buscar"
          :rows-per-page-options="[10, 20, 40]" :pagination-label="paginationLabel" flat bordered
          class="vendedores-table">
          <!-- Personalización de celdas -->
          <template v-slot:body-cell-user="props">
            <q-td :props="props" class="user-cell">
              <div class="flex items-center">
                <q-avatar color="primary" text-color="white" size="32px" class="q-mr-sm">
                  {{
                    props.row.name_user
                      ? props.row.name_user[0].toUpperCase()
                      : "V"
                  }}
                </q-avatar>
                <div>
                  <div class="text-weight-medium">
                    {{ props.row.name_user }} {{ props.row.lastname_user }}
                  </div>
                  <div class="text-caption text-grey-7">
                    {{ props.row.email_user }}
                  </div>
                </div>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-act="props">
            <q-td :props="props">
              <q-toggle v-model="props.row.estatus" :label="props.row.estatus ? 'Activo' : 'Inactivo'" color="green"
                unchecked-icon="clear" checked-icon="check" @click="cambiarEstatus(props.row, props.row.index)" />
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div class="flex justify-center">
                <q-btn flat round color="secondary" icon="mdi-account-multiple-plus-outline"
                  @click="asignarCliente(props.row)">
                  <q-tooltip class="bg-secondary text-white shadow-4" :offset="[10, 10]">
                    Asignar Clientes
                  </q-tooltip>
                </q-btn>
                <q-btn flat round color="amber-8" icon="mdi-pencil" @click="editedItem(props.row)">
                  <q-tooltip class="bg-amber-8 text-white shadow-4" :offset="[10, 10]">
                    Editar vendedor
                  </q-tooltip>
                </q-btn>
              </div>
            </q-td>
          </template>

          <!-- Estado vacío -->
          <template v-slot:no-data>
            <div class="full-width row flex-center q-pa-lg">
              <div class="text-center">
                <q-icon name="mdi-account-off" size="48px" color="grey-5" />
                <div class="text-h6 text-grey-8 q-mt-sm">
                  No hay vendedores disponibles
                </div>
                <div class="text-body2 text-grey-7 q-mb-md">
                  Crea un nuevo vendedor para comenzar
                </div>
                <q-btn color="primary" icon-right="mdi-account-plus" label="Crear Vendedor" @click="addVendedor()" />
              </div>
            </div>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { computed, onMounted, reactive, ref } from "vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalAddClients from "src/components/Vendedores/modalAddClients.vue";
import modalAddVendedor from "src/components/Vendedores/modalAddVendedor.vue";
import modalConfirmChangeStatusSeller from "src/components/Vendedores/modalConfirmChangeStatusSeller.vue";

onMounted(() => {
  getAllVendedoras();
  getAllClients();
});

const buscar = ref("");
const columns = [
  {
    name: "userId",
    align: "center",
    label: "ID",
    field: "userId",
    sortable: true,
  },
  {
    name: "user",
    align: "left",
    label: "Vendedor",
    field: "user",
    sortable: true,
  },
  {
    name: "email_user",
    align: "left",
    label: "Correo",
    field: "email_user",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "Rol",
    field: "name",
    sortable: true,
  },
  {
    name: "act",
    align: "center",
    label: "Estatus",
    field: "act",
    sortable: true,
  },
  {
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
  },
];

// Función para personalizar la etiqueta de paginación
const paginationLabel = (firstRowIndex, endRowIndex, totalRowsNumber) => {
  return `${firstRowIndex} a ${endRowIndex} de ${totalRowsNumber} vendedores`;
};

let vendedores = ref([]);
// obtener todos los vendedores
const getAllVendedoras = async () => {
  try {
    const response = await api.get(`usersType/4`);
    if (response.status == 201 || response.status == 200) {
      vendedores.value = response.data.map((item, index) => {
        item.estatus = item.status === 1 ? true : false;
        item.index = index;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

let clientes = ref([]);
//obtener todos los clientes
const getAllClients = async () => {
  try {
    const response = await api.get(`convertidora/clientSeller`);
    if (response.status == 200 || response.status == 201) {
      clientes.value = response.data.map((item) => {
        item.loading = false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_add_client = ref(false);
let modelAddClient = reactive({
  client_id: null,
  user_id: null,
});

const seller = ref("");
// asignar clientes a vendedor
const asignarCliente = (item) => {
  modelAddClient.user_id = item.userId;
  seller.value = `${item.name_user} ${item.lastname_user}`;
  modal_add_client.value = true;
};

//agregar cliente a vendedor
const addClienteVendedor = async (idClient, index) => {
  try {
    clientes.value[index].loading = true;
    modelAddClient.client_id = idClient;
    const response = await api.post(
      `convertidora/addClientSeller`,
      modelAddClient
    );
    if (response.status == 200 || response.status == 201) {
      modelAddClient.client_id = null;
      getAllClients();
    }
  } catch (e) {
    console.log(e);
  } finally {
    clientes.value[index].loading = false;
  }
};

//remover cliente de vendedor
const removeCliente = async (id) => {
  try {
    const response = await api.delete(`convertidora/removeClient/${id}`);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllClients();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

const modal_confirm_status = ref(false);
const vendedor = ref({});
const statusVendedor = ref(null);
const indexVendedor = ref(null);
// cambiar estatus de vendedor
const cambiarEstatus = (item, index) => {
  statusVendedor.value = item.estatus;
  indexVendedor.value = index;
  vendedor.value = { ...item };
  modal_confirm_status.value = true;
}

// confirmar cambio de estatus de vendedor
const closeModalAddClient = () => {
  modelAddClient.client_id = null;
  modelAddClient.user_id = null;
  seller.value = "";
  modal_add_client.value = false;
};

const modal_vendedor = ref(false);
const accion = ref("");
// titulo del modal
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear Vendedor" : "Editar Vendedor";
});
let modelVendedor = reactive({
  name_user: "",
  lastname_user: "",
  email_user: "",
  password: "",
  role_id: 4,
  status: 1,
  isPwd: true,
});

const addVendedor = () => {
  accion.value = "add";
  modal_vendedor.value = true;
};

// crear nuevo vendedor
const createNewUser = async () => {
  try {
    modelVendedor.email_user = modelVendedor.email_user + "@cc.com";
    const response = await api.post(`users`, modelVendedor);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllVendedoras();
      closeModalVendedor();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

// confirmar cambio de estatus de vendedor
const confirmUpdateStatus = async () => {
  try {
    let data = {
      status: vendedor.value.estatus ? 1 : 0,
    }
    const response = await api.put(
      `convertidora/sellers/${vendedor.value.userId}`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllVendedoras();
      closeModalConfirmStatus();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
};

// cerrar modal de vendedor
const closeModalVendedor = () => {
  modelVendedor.name_user = "";
  modelVendedor.lastname_user = "";
  modelVendedor.email_user = "";
  modelVendedor.password = "";
  modelVendedor.role_id = 4;
  modelVendedor.status = 1;
  accion.value = "";
  modal_vendedor.value = false;
};

const closeModalConfirmStatus = () => {
  vendedor.value = {};
  vendedores.value[indexVendedor.value].estatus = !statusVendedor.value;
  modal_confirm_status.value = false;
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos para la página de vendedores
.vendedores-card {
  border-radius: $card-border-radius;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: box-shadow $transition-speed;

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }

  .search-input {
    .q-field__control {
      border-radius: 8px;
    }
  }

  .vendedores-table {
    .q-table__top {
      padding: 16px;
    }

    thead tr th {
      font-weight: 600;
      background-color: $secondary;
    }

    tbody tr {
      transition: background-color $transition-speed;

      &:hover {
        background-color: rgba(0, 0, 0, 0.03);
      }
    }

    .user-cell {
      padding: 12px 8px;
    }

    .status-badge {
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 12px;
    }
  }
}

// Estilos para modo oscuro
body.body--dark {
  .vendedores-card {
    background-color: #1e1e1e;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);

    &:hover {
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }

    .vendedores-table {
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
</style>
