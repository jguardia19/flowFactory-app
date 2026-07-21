<template>
  <q-page padding class="bg-grey-2">
    <!-- Modal para crear/editar servicios -->
    <q-dialog v-model="modal_service">
      <q-card style="width: 500px; max-width: 90vw" class="service-modal">
        <q-card-section class="bg-secondary text-white flex justify-between">
          <div class="text-h6">{{ titleModal }}</div>
          <q-btn flat round icon="mdi-close" @click="closeModal()"></q-btn>
        </q-card-section>

        <q-separator />

        <q-card-section
          style="max-height: 70vh"
          class="scroll bg-white text-black"
        >
          <div class="row">
            <div class="col-12">
              <q-input
                outlined
                label="Nombre del Servicio"
                v-model="modelService.name"
                class="q-mb-md"
                :rules="[(val) => !!val || 'El nombre es obligatorio']"
              ></q-input>
              <div class="q-gutter-sm q-mt-md" v-if="accion === 'edit'">
                <p class="text-subtitle1 q-mb-xs">Estatus del Servicio:</p>
                <q-radio
                  v-model="modelService.status"
                  :val="1"
                  label="Activo"
                  color="positive"
                />
                <q-radio
                  v-model="modelService.status"
                  :val="0"
                  label="Inactivo"
                  color="negative"
                />
              </div>
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right" class="bg-white q-pa-md">
          <q-btn flat label="Cancelar" color="negative" @click="closeModal()" />
          <q-btn
            :label="accion === 'add' ? 'CREAR' : 'GUARDAR CAMBIOS'"
            :color="accion === 'add' ? 'secondary' : 'warning'"
            :icon-right="accion === 'add' ? 'mdi-plus' : 'mdi-content-save'"
            @click="accion === 'add' ? createService() : updatedService()"
            :loading="loading"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Contenido principal -->
    <div class="row q-col-gutter-md">
      <!-- Header con título y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon
                  name="mdi-truck-cargo-container"
                  size="32px"
                  class="q-mr-sm"
                />
                Servicios de Transporte
                <q-chip color="secondary" text-color="white" class="q-ml-sm">
                  {{ services.length }}
                </q-chip>
              </div>
              <q-btn
                color="secondary"
                label="Crear Servicio"
                icon-right="mdi-plus-circle"
                class="create-btn"
                @click="addService()"
              ></q-btn>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Filtros y búsqueda -->
      <div class="col-12">
        <q-card class="filter-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center">
              <div class="col-12 col-md-6">
                <q-input
                  outlined
                  dense
                  v-model="searchText"
                  placeholder="Buscar servicio..."
                  class="search-input"
                  clearable
                >
                  <template v-slot:prepend>
                    <q-icon name="mdi-magnify" />
                  </template>
                </q-input>
              </div>
              <div class="col-12 col-md-6 q-mt-md">
                <div class="row justify-end">
                  <q-btn-toggle
                    v-model="statusFilter"
                    toggle-color="primary"
                    :options="[
                      { label: 'Todos', value: 'all' },
                      { label: 'Activos', value: 'active' },
                      { label: 'Inactivos', value: 'inactive' },
                    ]"
                    dense
                    spread
                    class="status-toggle"
                  />
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Contenedor de servicios -->
      <div class="col-12">
        <q-card class="services-container-card">
          <q-card-section>
            <div v-if="filteredServices.length === 0" class="empty-state">
              <q-icon name="mdi-truck-remove" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                {{
                  services.length === 0
                    ? "No hay servicios disponibles"
                    : "No se encontraron servicios con los filtros aplicados"
                }}
              </div>
              <q-btn
                v-if="services.length === 0"
                color="primary"
                label="Crear Primer Servicio"
                class="q-mt-md"
                icon-right="mdi-plus"
                @click="addService()"
              ></q-btn>
              <q-btn
                v-else
                color="primary"
                label="Limpiar Filtros"
                class="q-mt-md"
                icon-right="mdi-filter-remove"
                @click="clearFilters"
              ></q-btn>
            </div>
            <div v-else class="container-services">
              <div
                class="service-card q-hoverable"
                v-for="(item, index) of filteredServices"
                :key="index"
                @click="editedItem(item)"
                :class="{ 'inactive-service': item.status === 0 }"
              >
                <div class="service-icon">
                  <q-icon
                    name="mdi-truck-cargo-container"
                    size="35px"
                    color="white"
                  ></q-icon>
                </div>
                <div class="service-content">
                  <div class="service-name">{{ item.name }}</div>
                  <div class="service-status">
                    <q-badge
                      :color="item.status === 1 ? 'positive' : 'negative'"
                      class="status-badge"
                    >
                      {{ item.status === 1 ? "Activo" : "Inactivo" }}
                    </q-badge>
                  </div>
                </div>
                <!-- <q-avatar
                  class="service-avatar"
                  color="secondary"
                  text-color="white"
                >
                  {{ item.name[0].toUpperCase() }}
                </q-avatar> -->
                <div class="service-actions">
                  <q-btn
                    flat
                    round
                    color="primary"
                    icon="mdi-pencil"
                    size="sm"
                    @click.stop="editedItem(item)"
                  >
                    <q-tooltip>Editar</q-tooltip>
                  </q-btn>
                  <q-btn
                    flat
                    round
                    :color="item.status === 1 ? 'negative' : 'positive'"
                    :icon="
                      item.status === 1
                        ? 'mdi-close-circle'
                        : 'mdi-check-circle'
                    "
                    size="sm"
                    @click.stop="toggleStatus(item)"
                  >
                    <q-tooltip>{{
                      item.status === 1 ? "Desactivar" : "Activar"
                    }}</q-tooltip>
                  </q-btn>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";
import { useQuasar } from "quasar";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();
const $q = useQuasar();

onMounted(() => {
  getAllServices();
});

// Estado
let services = ref([]);
const modal_service = ref(false);
const accion = ref("");
const idEdit = ref(null);
const loading = ref(false);
const searchText = ref("");
const statusFilter = ref("all");

// Modelo para el servicio
let modelService = reactive({
  name: "",
  status: 1,
});

// Obtener todos los servicios
const getAllServices = async () => {
  try {
    loading.value = true;
    const response = await api.get(`convertidora/serviceTransport`);
    if (response.status == 200 || response.status == 201) {
      services.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los servicios"
    );
  } finally {
    loading.value = false;
  }
};

// Servicios filtrados
const filteredServices = computed(() => {
  let result = [...services.value];

  // Filtrar por texto de búsqueda
  if (searchText.value) {
    const searchLower = searchText.value.toLowerCase();
    result = result.filter((service) =>
      service.name.toLowerCase().includes(searchLower)
    );
  }

  // Filtrar por estado
  if (statusFilter.value === "active") {
    result = result.filter((service) => service.status === 1);
  } else if (statusFilter.value === "inactive") {
    result = result.filter((service) => service.status === 0);
  }

  return result;
});

// Limpiar filtros
const clearFilters = () => {
  searchText.value = "";
  statusFilter.value = "all";
};

// Título del modal
const titleModal = computed(() => {
  return accion.value === "add"
    ? "Crear Servicio de Transporte"
    : "Editar Servicio";
});

// Abrir modal para crear servicio
const addService = () => {
  accion.value = "add";
  modelService.name = "";
  modelService.status = 1;
  modal_service.value = true;
};

// Crear servicio
const createService = async () => {
  if (!modelService.name.trim()) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "El nombre del servicio es obligatorio"
    );
    return;
  }

  try {
    loading.value = true;
    const response = await api.post(
      `convertidora/serviceTransport`,
      modelService
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      await getAllServices();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al crear el servicio"
    );
  } finally {
    loading.value = false;
  }
};

// Editar servicio
const editedItem = (item) => {
  idEdit.value = item.id;
  modelService.name = item.name;
  modelService.status = item.status;
  accion.value = "edit";
  modal_service.value = true;
};

// Actualizar servicio
const updatedService = async () => {
  if (!modelService.name.trim()) {
    notification.setActiveNotification(
      "warning",
      "mdi-alert",
      "El nombre del servicio es obligatorio"
    );
    return;
  }

  try {
    loading.value = true;
    const response = await api.put(
      `convertidora/serviceTransport/${idEdit.value}`,
      modelService
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      idEdit.value = null;
      await getAllServices();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al actualizar el servicio"
    );
  } finally {
    loading.value = false;
  }
};

// Cambiar estado del servicio
const toggleStatus = (item) => {
  $q.dialog({
    title: item.status === 1 ? "Desactivar Servicio" : "Activar Servicio",
    message: `¿Está seguro que desea ${
      item.status === 1 ? "desactivar" : "activar"
    } el servicio "${item.name}"?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      loading.value = true;
      const updatedItem = {
        name: item.name,
        status: item.status === 1 ? 0 : 1,
      };

      const response = await api.put(
        `convertidora/serviceTransport/${item.id}`,
        updatedItem
      );

      if (response.status == 200 || response.status == 201) {
        notification.setActiveNotification(
          "success",
          "mdi-check-circle",
          `Servicio ${
            updatedItem.status === 1 ? "activado" : "desactivado"
          } correctamente`
        );
        await getAllServices();
      }
    } catch (e) {
      console.log(e);
      notification.setActiveNotification(
        "error",
        "mdi-alert",
        e.response?.data?.message || "Error al cambiar el estado del servicio"
      );
    } finally {
      loading.value = false;
    }
  });
};

// Cerrar modal
const closeModal = () => {
  modelService.name = "";
  accion.value = "";
  modal_service.value = false;
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos generales
.header-card,
.filter-card,
.services-container-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  margin-bottom: 16px;
}

.create-btn {
  height: 46px;
  font-weight: 500;
  border-radius: 23px;
  padding: 0 20px;
}

.search-input {
  width: 100%;
}

.status-toggle {
  border-radius: 8px;
  width: 50%;
  overflow: hidden;
}

// Contenedor de servicios
.services-container-card {
  min-height: 300px;

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
  }
}

.container-services {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 10px;
}

.service-card {
  width: 280px;
  height: 100px;
  position: relative;
  border-radius: $card-border-radius;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  background-color: white;
  transition: all $transition-speed ease;
  display: flex;
  cursor: pointer;
  padding: 15px;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
  }

  .service-icon {
    width: 60px;
    height: 60px;
    background-color: $yellow_horizon;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
  }

  .service-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .service-name {
      font-size: 16px;
      font-weight: 600;
      color: $secondary;
      margin-bottom: 8px;
      line-height: 1.2;
    }

    .service-status {
      .status-badge {
        font-size: 12px;
        padding: 4px 8px;
        border-radius: 4px;
      }
    }
  }

  .service-avatar {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
  }

  .service-actions {
    position: absolute;
    bottom: 10px;
    right: 10px;
    display: flex;
    gap: 5px;
    opacity: 0;
    transition: opacity $transition-speed ease;
  }

  &:hover .service-actions {
    opacity: 1;
  }

  &.inactive-service {
    border: 2px solid $negative;
    opacity: 0.8;

    &:hover {
      opacity: 1;
    }
  }
}

// Modal de servicio
.service-modal {
  border-radius: $card-border-radius;
  overflow: hidden;
}

// Estilos para modo oscuro
body.body--dark {
  .header-card,
  .filter-card,
  .services-container-card {
    background-color: #1e1e1e;
  }

  .service-card {
    background-color: #1e1e1e;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

    &:hover {
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    }

    .service-content .service-name {
      color: $secondary;
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-services {
    justify-content: center;
  }

  .service-card {
    width: 100%;
    max-width: 280px;
  }
}
</style>
