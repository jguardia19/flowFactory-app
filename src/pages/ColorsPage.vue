<template>
  <q-page padding>
    <modal-create-colors
      :modal="modal_color"
      :datos="modelColor"
      :action="accion"
      :title="titleModal"
      @close="closeModal"
      @save="saveColor"
      @updated="updatedColor"
    ></modal-create-colors>

    <modal-confirm-status
      :modal="modal_confirm_status"
      :color="colorToChangeStatus"
      @close="modal_confirm_status = false"
      @confirm="confirmUpdateStatus"
    ></modal-confirm-status>

    <div class="row">
      <div class="col-12">
        <q-table
          title=""
          :rows="colors"
          :columns="columns"
          row-key="name"
          :rows-per-page-options="[20, 40]"
        >
          <template v-slot:top>
            <div class="col-4 q-table__title">
              Colores
              <q-icon
                name="mdi-format-color-fill"
                color="primary"
                size="32px"
              />
            </div>
            <q-space />
            <q-btn
              color="primary"
              icon-right="add_circle_outline"
              label="Crear Color"
              @click="createColor()"
            />
          </template>

          <template v-slot:body-cell-act="props">
            <q-td :props="props">
              <div>
                <q-chip
                  outline
                  :color="props.row.estado ? 'green-7' : 'negative'"
                  text-color="white"
                  :icon="props.row.estado ? 'mdi-check-circle' : 'warning'"
                >
                  <span v-if="props.row.estado">Activo</span>
                  <span v-else>Inactivo</span>
                </q-chip>
                <q-toggle
                  checked-icon="check"
                  v-model="props.row.estado"
                  color="green"
                  clickeable
                  @click="openConfirmStatusModal(props.row)"
                  unchecked-icon="clear"
                />
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <div>
                <q-btn flat round color="secondary" icon="mdi-eye">
                  <q-tooltip
                    class="bg-amber text-black shadow-4"
                    :offset="[10, 10]"
                  >
                    Ver Proveedor
                  </q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  round
                  color="warning"
                  icon="mdi-pencil"
                  @click="editedItem(props.row)"
                >
                  <q-tooltip
                    class="bg-amber text-black shadow-4"
                    :offset="[10, 10]"
                  >
                    Editar Proveedor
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
import { ref, reactive, computed, onMounted } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalCreateColors from "src/components/Colors/modalCreateColors.vue";
import modalConfirmStatus from "src/components/Colors/modalConfirmStatus.vue";

let colors = ref([]);
const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "name",
    align: "center",
    label: "Nombre",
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
  { name: "actions", align: "center", label: "Acciones", field: "actions" },
];

onMounted(() => {
  getAllColors();
});

const getAllColors = async () => {
  try {
    const response = await api.get(`convertidora/colors`);
    if (response.status == 200) {
      colors.value = response.data.map((item) => {
        item.estado = item.status === 1 ? true : false;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_color = ref(false);
let modelColor = reactive({
  name: "",
  status: 1,
});
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear Color" : "Editar Color";
});

const createColor = () => {
  accion.value = "add";
  modal_color.value = true;
};

const saveColor = async () => {
  try {
    const response = await api.post(`convertidora/colors`, modelColor);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllColors();
      closeModal();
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
const editedItem = (item) => {
  idEdit.value = item.id;
  modelColor = Object.assign({}, item);
  accion.value = "edit";
  modal_color.value = true;
};

// Variables y métodos para el modal de confirmación de cambio de estatus
const modal_confirm_status = ref(false);
const colorToChangeStatus = ref({});

const openConfirmStatusModal = (item) => {
  // Revertimos temporalmente el cambio del toggle para que se muestre correctamente en el modal
  item.estado = !item.estado;
  colorToChangeStatus.value = { ...item };
  modal_confirm_status.value = true;
};

const confirmUpdateStatus = () => {
  // Cambiamos el estado y actualizamos
  colorToChangeStatus.value.estado = !colorToChangeStatus.value.estado;
  colorToChangeStatus.value.status = colorToChangeStatus.value.estado ? 1 : 0;
  updateStatus(colorToChangeStatus.value);
  modal_confirm_status.value = false;
};

const updateStatus = (item) => {
  console.log(item);
  // try {
  //   const response = await api.put(`convertidora/colors/${item.id}`, item);
  //   if (response.status == 200 || response.status == 201) {
  //     notification.setActiveNotification(
  //       "success",
  //       "mdi-check-circle",
  //       response.data.message
  //     );
  //     getAllColors();
  //   }
  // } catch (e) {
  //   console.log(e);
  //   notification.setActiveNotification(
  //     "error",
  //     "mdi-alert",
  //     e.response.data.message
  //   );
  // }
};

const updatedColor = async () => {
  try {
    const response = await api.put(
      `convertidora/colors/${idEdit.value}`,
      modelColor
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllColors();
      closeModal();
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

const closeModal = () => {
  modelColor.name = "";
  modal_color.value = false;
};
</script>

<style></style>
