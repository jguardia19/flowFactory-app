<template>
  <q-page padding class="bg-grey-2">
    <modal-camion
      :modal="modal_camion"
      :datos="modelCamion"
      :accion="action"
      :title="titleModal"
      :serviceTransporter="services"
      :capacity="capacidadTotal"
      @close="closeModal"
      @save="saveNewCamion"
    ></modal-camion>

    <div class="row q-col-gutter-md">
      <!-- Header con título y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon name="mdi-truck" size="32px" class="q-mr-sm" />
                Gestión de Camiones
                <q-chip color="secondary" text-color="white" class="q-ml-sm">
                  {{ camiones.length }}
                </q-chip>
              </div>
              <q-btn
                color="secondary"
                label="Crear Camión"
                icon-right="mdi-plus-circle"
                class="create-btn"
                @click="addCamion()"
              ></q-btn>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Contenedor de camiones -->
      <div class="col-12">
        <q-card class="camiones-container-card">
          <q-card-section>
            <div v-if="camiones.length === 0" class="empty-state">
              <q-icon name="mdi-truck-remove" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay camiones disponibles
              </div>
              <q-btn
                color="primary"
                label="Crear Primer Camión"
                class="q-mt-md"
                icon-right="mdi-plus"
                @click="addCamion()"
              ></q-btn>
            </div>
            <div v-else class="container-camiones">
              <div
                class="card-camion q-hoverable"
                v-for="(item, index) of camiones"
                :key="index"
                @click="editCamion(item)"
              >
                <div class="truck-image-container">
                  <img
                    class="truck-image"
                    :src="item.name === 'Trailer' ? trailerImage : tortonImage"
                    :alt="item.name"
                  />
                </div>
                <div class="content">
                  <div class="truck-type">{{ item.name }}</div>
                  <div class="truck-details">
                    <div class="detail-item">
                      <q-icon name="mdi-tag" size="16px" class="q-mr-xs" />
                      <span>{{ item.marca }}</span>
                    </div>
                    <div class="detail-item">
                      <q-icon name="mdi-car-info" size="16px" class="q-mr-xs" />
                      <span>{{ item.modelo }}</span>
                    </div>
                    <div class="detail-item">
                      <q-icon
                        name="mdi-cube-outline"
                        size="16px"
                        class="q-mr-xs"
                      />
                      <span>{{ formatCapacity(item.capacity) }}</span>
                    </div>
                  </div>
                  <div class="truck-actions">
                    <q-btn
                      flat
                      round
                      color="primary"
                      icon="mdi-pencil"
                      size="sm"
                      @click.stop="editCamion(item)"
                    >
                      <q-tooltip>Editar</q-tooltip>
                    </q-btn>
                    <q-btn
                      flat
                      round
                      color="negative"
                      icon="mdi-delete"
                      size="sm"
                      @click.stop="deleteCamion(item.id)"
                    >
                      <q-tooltip>Eliminar</q-tooltip>
                    </q-btn>
                  </div>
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

// Importar las imágenes directamente
import trailerImage from "src/assets/trailer-image.svg";
import tortonImage from "src/assets/torton-image.svg";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();
const $q = useQuasar();

//import components
import modalCamion from "src/components/Camiones/modalCamion.vue";

onMounted(() => {
  getAllCamiones();
  getAllServices();
});

let camiones = ref([]);
const getAllCamiones = async () => {
  try {
    const response = await api.get(`convertidora/trucks`);
    if (response.status == 200) {
      camiones.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los camiones"
    );
  }
};

let services = ref([]);
const getAllServices = async () => {
  try {
    const response = await api.get(`convertidora/serviceTransportActives`);
    if (response.status == 200) {
      services.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los servicios"
    );
  }
};

const modal_camion = ref(false);
const action = ref("");

//variable computada para titulo
const titleModal = computed(() => {
  return action.value === "add" ? "Crear Nuevo Camión" : "Editar Camión";
});

// variable computada que genera la capacida en metros cubicos de un camion
const capacidadTotal = computed(() => {
  let valor =
    parseFloat(modelCamion.large) *
    parseFloat(modelCamion.width) *
    parseFloat(modelCamion.height);
  return (
    new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2 }).format(valor) +
    "m³"
  );
});

// Función para formatear la capacidad
const formatCapacity = (capacity) => {
  return (
    new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2 }).format(
      capacity
    ) + "m³"
  );
};

//modelo de datos
let modelCamion = reactive({
  service_id: null,
  name: "",
  marca: "",
  modelo: "",
  large: 0,
  width: 0,
  height: 0,
  capacity: 0,
  unity: "m3",
  status: 1,
});

const addCamion = () => {
  action.value = "add";
  modal_camion.value = true;
};

const editCamion = (item) => {
  action.value = "edit";
  Object.assign(modelCamion, item);
  modal_camion.value = true;
};

const deleteCamion = (id) => {
  $q.dialog({
    title: "Confirmar eliminación",
    message: "¿Está seguro que desea eliminar este camión?",
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      const response = await api.delete(`convertidora/trucks/${id}`);
      if (response.status == 200) {
        notification.setActiveNotification(
          "success",
          "mdi-check-circle",
          "Camión eliminado correctamente"
        );
        getAllCamiones();
      }
    } catch (e) {
      console.log(e);
      notification.setActiveNotification(
        "error",
        "mdi-alert",
        e.response?.data?.message || "Error al eliminar el camión"
      );
    }
  });
};

const saveNewCamion = async () => {
  try {
    modelCamion.capacity =
      parseFloat(modelCamion.large) *
      parseFloat(modelCamion.width) *
      parseFloat(modelCamion.height);

    let response;
    if (action.value === "add") {
      response = await api.post(`convertidora/trucks`, modelCamion);
    } else {
      response = await api.put(
        `convertidora/trucks/${modelCamion.id}`,
        modelCamion
      );
    }

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message || "Operación exitosa"
      );
      getAllCamiones();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error en la operación"
    );
  }
};

const closeModal = () => {
  action.value = "";
  modelCamion.service_id = null;
  modelCamion.name = "";
  modelCamion.marca = "";
  modelCamion.modelo = "";
  modelCamion.large = 0;
  modelCamion.width = 0;
  modelCamion.height = 0;
  modelCamion.capacity = 0;
  modal_camion.value = false;
};
</script>

<style lang="scss">
// Variables
$card-border-radius: 12px;
$transition-speed: 0.3s;

// Estilos generales
.header-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .create-btn {
    height: 46px;
    font-weight: 500;
    border-radius: 23px;
    padding: 0 20px;
  }
}

// Contenedor de camiones
.camiones-container-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  min-height: 300px;

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
  }
}

.container-camiones {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 10px;
}

.card-camion {
  width: 320px;
  height: auto;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  background-color: white;
  transition: all $transition-speed ease;
  display: flex;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
  }

  .truck-image-container {
    width: 40%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(0, 0, 0, 0.03);
    padding: 10px;

    .truck-image {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  }

  .content {
    width: 60%;
    padding: 15px;
    position: relative;
    display: flex;
    flex-direction: column;

    .truck-type {
      font-size: 18px;
      font-weight: 600;
      color: $secondary;
      margin-bottom: 8px;
    }

    .truck-details {
      flex-grow: 1;

      .detail-item {
        display: flex;
        align-items: center;
        margin-bottom: 5px;
        font-size: 14px;
        color: $grey-7;
      }
    }

    .truck-actions {
      display: flex;
      justify-content: flex-end;
      gap: 5px;
      opacity: 0.7;
      transition: opacity $transition-speed ease;
    }
  }

  &:hover .truck-actions {
    opacity: 1;
  }
}

// Estilos para modo oscuro
body.body--dark {
  .card-camion {
    background-color: #1e1e1e;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

    &:hover {
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    }

    .truck-image-container {
      background-color: rgba(255, 255, 255, 0.05);
    }

    .content {
      .truck-type {
        color: $secondary;
      }

      .truck-details .detail-item {
        color: $grey-5;
      }
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-camiones {
    justify-content: center;
  }

  .card-camion {
    width: 100%;
    max-width: 320px;
  }
}
</style>
