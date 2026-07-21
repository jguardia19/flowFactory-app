<template>
  <q-page padding>
    <ModalUser :modal="modal_user" :title="titleModal" :datos="modelUser" :types="typeUsers" :action="action"
      @save="createNewUser" @edit="updatedUser" @close="closeModalUser">
    </ModalUser>

    <div class="row">
      <div class="col-12">
        <q-table title="" :rows="usuarios" :columns="columns" row-key="name" :filter="buscar"
          :rows-per-page-options="[20, 40]">
          <template v-slot:top>
            <div class="col-4 q-table__title">
              Usuarios
              <q-icon name="mdi-account-plus" color="primary" size="32px" />
            </div>
            <div class="col-4">
              <q-input label="Buscar Usuario" outlined v-model="buscar">
                <template v-slot:append>
                  <q-icon v-if="buscar !== ''" name="close" @click="buscar = ''" class="cursor-pointer" />
                  <q-icon name="search" />
                </template>
              </q-input>
            </div>
            <q-space />
            <q-btn color="primary" icon-right="add_circle_outline" label="Crear Usuario Nuevo" @click="addUsuario()" />
          </template>

          <template v-slot:body-cell-name="props">
            <q-td :props="props">
              <div>
                <q-chip outline color="secondary">
                  {{ props.row.name_user }} {{ props.row.lastname_user }}
                </q-chip>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-type="props">
            <q-td :props="props">
              <div>
                <q-chip outline color="secondary">
                  {{ props.row.name }}
                </q-chip>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-act="props">
            <q-td :props="props">
              <div>
                <q-chip outline :color="props.row.estatus ? 'green-7' : 'negative'" text-color="white"
                  :icon="props.row.estatus ? 'mdi-check-circle' : 'warning'">
                  <span v-if="props.row.estatus">Activo</span>
                  <span v-else>Inactivo</span>
                </q-chip>
                <q-toggle checked-icon="check" v-model="props.row.estatus" color="green" clickeable
                  @click="updateEstatusUser(props.row)" unchecked-icon="clear" />
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div>
                <q-btn flat round color="secondary" icon="mdi-eye">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Ver Usuario
                  </q-tooltip>
                </q-btn>
                <q-btn flat round color="warning" icon="mdi-pencil" @click="editedUser(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    Editar Usuario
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
const notification = useNotificationAppStore();

//import components
import ModalUser from "src/components/Users/ModalUser.vue";

onMounted(() => {
  getAllTypeUser();
  getAllUsers();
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
    name: "name",
    align: "center",
    label: "Usuario",
    field: "name",
    sortable: true,
  },
  {
    name: "email_user",
    align: "center",
    label: "Email",
    field: "email_user",
    sortable: true,
  },
  {
    name: "type",
    align: "center",
    label: "Rol de Usuario",
    field: "Type",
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

let usuarios = ref([]);
const getAllUsers = async () => {
  try {
    const response = await api.get(`users`);
    if (response.status == 200) {
      usuarios.value = response.data.map((item) => {
        item.estatus = item.status === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_user = ref(false);
const action = ref("");
let modelUser = reactive({
  name_user: "",
  lastname_user: "",
  email_user: "",
  password: "",
  role_id: null,
  status: 1,
  isPwd: false,
});

const titleModal = computed(() => {
  return action.value == "add" ? "Crear nuevo Usuario" : "Editar Usuario";
});

const addUsuario = () => {
  action.value = "add";
  modal_user.value = true;
};

const closeModalUser = () => {
  modelUser.name_user = "";
  modelUser.lastname_user = "";
  modelUser.email_user = "";
  modelUser.password = "";
  modelUser.role_id = null;
  modelUser.status = 1;
  idEdit.value = null;
  action.value = "";
  modal_user.value = false;
};

let typeUsers = ref([]);
const getAllTypeUser = async () => {
  try {
    const response = await api.get(`typeRolActives`);
    if (response.status == 200) {
      typeUsers.value = response.data;
    }
  } catch (e) {
    console.lo(e);
  }
};

const createNewUser = async () => {
  try {
    modelUser.email_user = modelUser.email_user + "@cc.com";
    const response = await api.post(`users`, modelUser);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllUsers();
      closeModalUser();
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

const idEdit = ref(null);
const editedUser = (item) => {
  modelUser.name_user = item.name_user;
  modelUser.lastname_user = item.lastname_user;
  let email = item.email_user.replace("@cc.com", "");
  modelUser.email_user = email;
  modelUser.role_id = item.roleId;
  idEdit.value = item.userId;
  action.value = "edit";
  modal_user.value = true;
};

const updateEstatusUser = async (user) => {
  let data = { ...user };
  data.status = user.estatus ? 1 : 0;
  data.role_id = user.roleId;
  let id = data.userId;

  try {
    const response = await api.put(`users/${id}`, data);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllUsers();
    }
  } catch (e) {
    console.log(e);
  }
};

const updatedUser = async () => {
  try {
    modelUser.email_user = modelUser.email_user + "@cc.com";
    const response = await api.put(`users/${idEdit.value}`, modelUser);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllUsers();
      closeModalUser();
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
</script>

<style></style>
