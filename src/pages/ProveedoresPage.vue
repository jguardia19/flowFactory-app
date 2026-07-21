<template>
  <q-page padding>
    <modal-add-proveedor
      :modal="modal_proveedor"
      :title="titleModal"
      :datos="modelProvider"
      :action="accion"
      @close="closeModal"
      @save="saveNewProvider"
      @edit="updatedProvedor"
    ></modal-add-proveedor>

    <div class="row q-mb-md">
      <div class="col-12 col-md-6">
        <h5 class="q-mt-none q-mb-md">
          <q-icon
            name="mdi-account-group"
            color="primary"
            size="32px"
            class="q-mr-sm"
          />
          Proveedores
          <q-chip color="primary" text-color="white">
            {{ filteredProveedores.length }}
          </q-chip>
        </h5>
      </div>
      <div class="col-12 col-md-6 text-right">
        <q-btn
          color="primary"
          icon-right="add_circle_outline"
          label="Crear Proveedor"
          @click="createProveedor()"
        />
      </div>
    </div>

    <div class="row q-mb-md">
      <div class="col-12 col-md-4">
        <q-input
          label="Buscar Proveedor"
          outlined
          v-model="buscar"
          clearable
          class="bg-white"
        >
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
          <template v-slot:append>
            <q-icon
              v-if="buscar !== ''"
              name="close"
              @click="buscar = ''"
              class="cursor-pointer"
            />
          </template>
        </q-input>
      </div>
      <div class="col-12 col-md-8 text-right">
        <q-btn-toggle
          v-model="viewMode"
          flat
          toggle-color="primary"
          :options="[
            { label: 'Tarjetas', value: 'cards', icon: 'mdi-view-grid' },
            { label: 'Lista', value: 'list', icon: 'mdi-view-list' },
          ]"
        />
      </div>
    </div>

    <!-- Vista de tarjetas -->
    <proveedores-card-view
      v-if="viewMode === 'cards'"
      :proveedores="filteredProveedores"
      :tiposDescarga="tiposDescarga"
      @edit="editedItem"
      @create="createProveedor"
    />

    <!-- Vista de tabla (implementar después) -->
    <div v-else class="row">
      <div class="col-12">
        <q-table
          title=""
          :rows="filteredProveedores"
          :columns="columns"
          row-key="id"
          :rows-per-page-options="[20, 40]"
        >
          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-chip
                :color="props.row.status ? 'green-7' : 'red-7'"
                text-color="white"
                :icon="
                  props.row.status ? 'mdi-check-circle' : 'mdi-close-circle'
                "
                size="sm"
              >
                {{ props.row.status ? "Activo" : "Inactivo" }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-type_discharge_id="props">
            <q-td :props="props">
              {{ getDischargeTypeName(props.row.type_discharge_id) }}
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
import modalAddProveedor from "src/components/Proveedores/modalAddProveedor.vue";
import ProveedoresCardView from "src/components/Proveedores/ProveedoresCardView.vue";

onMounted(() => {
  getAllProviders();
  getDischargeTypes();
});

let proveedores = ref([]);
const buscar = ref("");
const viewMode = ref("cards"); // Modo de visualización por defecto: cards o list
const tiposDescarga = ref([]);

// Definición de columnas para la tabla
const columns = [
  {
    name: "id",
    align: "center",
    label: "ID",
    field: "id",
    sortable: true,
  },
  {
    name: "name_provider",
    align: "left",
    label: "Nombre",
    field: "name_provider",
    sortable: true,
  },
  {
    name: "email",
    align: "left",
    label: "Correo",
    field: "email",
    sortable: true,
  },
  {
    name: "phone",
    align: "center",
    label: "Teléfono",
    field: "phone",
    sortable: true,
  },
  {
    name: "name_service",
    align: "left",
    label: "Servicio",
    field: "name_service",
    sortable: true,
  },
  {
    name: "type_discharge_id",
    align: "center",
    label: "Tipo de Descarga",
    field: "type_discharge_id",
    sortable: true,
  },
  {
    name: "status",
    align: "center",
    label: "Estatus",
    field: "status",
    sortable: true,
  },
  {
    name: "actions",
    align: "center",
    label: "Acciones",
    field: "actions",
  },
];

const filteredProveedores = computed(() => {
  if (!buscar.value) return proveedores.value;

  const searchTerm = buscar.value.toLowerCase();
  return proveedores.value.filter(
    (p) =>
      (p.name_provider && p.name_provider.toLowerCase().includes(searchTerm)) ||
      (p.email && p.email.toLowerCase().includes(searchTerm)) ||
      (p.phone && p.phone.toLowerCase().includes(searchTerm)) ||
      (p.rfc && p.rfc.toLowerCase().includes(searchTerm)) ||
      (p.name_service && p.name_service.toLowerCase().includes(searchTerm))
  );
});

const getAllProviders = async () => {
  try {
    const response = await api.get(`convertidora/providers`);
    if (response.status == 200) {
      proveedores.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const getDischargeTypes = async () => {
  try {
    const response = await api.get("convertidora/typeDischargeActives");
    if (response.status === 200) {
      tiposDescarga.value = response.data;
    }
  } catch (error) {
    console.error("Error al cargar tipos de descarga:", error);
  }
};

// Función para obtener el nombre del tipo de descarga
const getDischargeTypeName = (id) => {
  if (!id) return "No especificado";
  const type = tiposDescarga.value.find((t) => t.id === id);
  return type ? type.name : "Tipo desconocido";
};

const accion = ref("");
const modal_proveedor = ref(false);
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear un proveedor" : "Editar proveedor";
});
let modelProvider = reactive({
  name_provider: "",
  state: "",
  city: "",
  postal_code: "",
  colonia: "",
  email: "",
  direction: "",
  phone: "",
  rfc: "",
  name_service: "",
  type_discharge_id: null,
  status: 1,
});

const createProveedor = () => {
  accion.value = "add";
  modal_proveedor.value = true;
};

const saveNewProvider = async () => {
  try {
    const response = await api.post(`convertidora/providers`, modelProvider);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllProviders();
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
const idUpdated = ref(null);
const editedItem = (item) => {
  idUpdated.value = item.id;
  modelProvider = { ...item };
  accion.value = "edit";
  modal_proveedor.value = true;
};

const updatedProvedor = async () => {
  try {
    const response = await api.put(
      `convertidora/providers/${idUpdated.value}`,
      modelProvider
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllProviders();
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
  idUpdated.value = null;
  modelProvider.name_provider = "";
  modelProvider.email = "";
  modelProvider.direction = "";
  modelProvider.phone = "";
  modelProvider.rfc = "";
  modelProvider.name_service = "";
  modelProvider.type_discharge_id = null;
  modelProvider.state = "";
  modelProvider.city = "";
  modelProvider.postal_code = "";
  modelProvider.colonia = "";
  modelProvider.status = 1;
  accion.value = "";
  modal_proveedor.value = false;
};
</script>

<style lang="scss">
.q-page {
  background-color: #f5f5f5;
}
</style>
