<template>
  <q-page padding>
    <modal-type-user :modal="modal_type" :datos="modelTypeUser" :title="titleModal" :action="action" @close="closeModal"
      @save="saveTypeUser" @updated="updatedTypeUser">
    </modal-type-user>

    <modal-configurar-roles :modal="modal_conf" :datos="modelData" :modulos="modulesRol" :seleccionados="moduleSelected"
      @close="closeModalConfig" @selected="selectedRol" @save="addModulesRol"></modal-configurar-roles>

    <div class="row">
      <div class="col-12">
        <q-table title="Pedidos" :rows="typeUsers" :columns="columns" row-key="index" :rows-per-page-options="[20, 40]">
          <template v-slot:top="">
            <div class="col-4 q-table__title">
              Tipo de usuarios
              <q-icon name="mdi-account-switch" color="primary" size="32px" />
            </div>

            <q-space />
            <q-btn color="primary" icon-right="add_circle_outline" label="Crear tipo usuario"
              @click="createTypeUser()" />
          </template>
          <template v-slot:body-cell-index="props">
            <q-td :props="props">
              <div>
                {{ props.row.id }}
              </div>
            </q-td>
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
                <!-- <q-btn
                  flat
                  round
                  color="primary"
                  icon="mdi-eye"
                  @click="configPermisos(props.row, 'view')"
                >
                  <q-tooltip
                    class="bg-primary text-white shadow-4"
                    :offset="[10, 10]"
                  >
                    ver registro
                  </q-tooltip>
                </q-btn> -->
                <q-btn flat round color="amber" icon="edit" @click="editedItem(props.row)">
                  <q-tooltip class="bg-amber text-black shadow-4" :offset="[10, 10]">
                    editar registro
                  </q-tooltip>
                </q-btn>
                <q-btn flat round color="purple-7" icon="mdi-account-settings" @click="configPermisos(props.row)">
                  <q-tooltip class="bg-purple-7 text-white shadow-4" :offset="[10, 10]">
                    configurar permisos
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

//import components
import modalTypeUser from "src/components/typeUser/modalTypeUser.vue";
import modalConfigurarRoles from "src/components/typeUser/modalConfigurarRoles.vue";

onMounted(() => {
  getAllTypeUser();
});
const columns = [
  { name: "id", label: "ID", field: "id" },
  {
    name: "name",
    align: "center",
    label: "Tipo Usuario",
    field: "name",
    sortable: true,
  },
  {
    name: "description",
    align: "center",
    label: "Descripción",
    field: "description",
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

let typeUsers = ref([]);
let modelTypeUser = reactive({
  name: "",
  description: "",
  status: 1,
});
const modal_type = ref(false);
const action = ref("");
const titleModal = computed(() => {
  return action.value === "add"
    ? "Crear tipo de Usuario"
    : "Editar tipo de Usuario";
});
const getAllTypeUser = async () => {
  try {
    const response = await api.get(
      `typeRol`
    );
    if (response.status == 200) {
      typeUsers.value = response.data.map((item) => {
        item.active = item.status === 1 ? true : false;
        return item;
      });
      console.log(typeUsers.value);
    }
  } catch (e) {
    console.log(e);
  }
};

const createTypeUser = () => {
  action.value = "add";
  modal_type.value = true;
};

const saveTypeUser = async () => {
  try {
    const response = await api.post(
      `typeRol`,
      modelTypeUser
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllTypeUser();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const idUpdated = ref(null);
const editedItem = (item) => {
  idUpdated.value = item.id;
  modelTypeUser.name = item.name;
  modelTypeUser.description = item.description;
  modalTypeUser.status = item.status;
  action.value = "edit";
  modal_type.value = true;
};

const updatedTypeUser = async () => {
  try {
    const response = await api.put(
      `typeRol/${idUpdated.value}`,
      modelTypeUser
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllTypeUser();
      closeModal();
    }
  } catch (e) {
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
    console.log(e);
  }
};

const modal_conf = ref(false);
let modelData = reactive({});
let modulesRol = ref([]);
let idRol = ref(null);
const configPermisos = async (type) => {
  idRol.value = type.id;
  try {
    const response = await api.get(
      `modulesRol/${type.id}`
    );
    if (response.status == 200 || response.status == 201) {
      modulesRol.value = response.data.map((item) => {
        item.asignado = item.active === 1 ? true : false;
        return item;
      });
      modal_conf.value = true;
    }
  } catch (e) {
    console.log(e);
  }
};

let moduleSelected = ref([]);
const selectedRol = (item) => {
  let index = moduleSelected.value.findIndex(
    (i) => i.moduleId === item.module_id
  );

  if (index >= 0) {
    moduleSelected.value[index].active = item.asignado ? 1 : 0;
  } else {
    moduleSelected.value.push({
      roleId: idRol.value,
      moduleId: item.module_id,
      active: item.asignado ? 1 : 0,
    });
  }
};

const addModulesRol = async () => {
  try {
    let data = {
      modules: [...moduleSelected.value],
    };
    const response = await api.post(
      `addModuleRol`,
      data
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      closeModalConfig();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const closeModal = () => {
  action.value = "";
  modelTypeUser.name = "";
  modelTypeUser.status = 1;
  delete modelTypeUser.id;
  modal_type.value = false;
};

const closeModalConfig = () => {
  moduleSelected.value = [];
  modulesRol.value = [];
  modal_conf.value = false;
};
</script>

<style></style>
