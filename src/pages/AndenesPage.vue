<template>
  <q-page padding class="bg-grey-2">
    <!-- Modal para crear anden -->
    <modal-anden :modal="modal_anden" :datos="modelAnden" @close="closeModal" @save="saveAnden"></modal-anden>
    <!-- Modal para editar anden -->
    <modal-edit-anden :modal="modal_edit_anden" :datos="selectedAnden" @close="closeEditModal"
      @save="updateAnden"></modal-edit-anden>
    <!-- Modal para ver información del anden -->
    <modal-info-anden :modal="modal_info_anden" :andenData="selectedAndenInfo"
      @close="closeModalInfo"></modal-info-anden>

    <div class="row q-col-gutter-md">
      <!-- Header con título y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon name="mdi-warehouse" size="32px" class="q-mr-sm" />
                Andenes de Carga
                <q-chip color="secondary" text-color="white" class="q-ml-sm">
                  {{ andenes.length }}
                </q-chip>
              </div>
              <q-btn color="secondary" label="Crear Nuevo Anden" icon-right="mdi-plus-circle" class="create-btn"
                @click="createAnden()"></q-btn>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de andenes -->
      <div class="col-12">
        <q-card class="andenes-container-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-dock-window" size="24px" class="q-mr-sm text-secondary" />
              Andenes Disponibles
            </div>

            <div v-if="andenes.length === 0" class="empty-state">
              <q-icon name="mdi-truck-remove-outline" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay andenes disponibles
              </div>
            </div>

            <div v-else class="container-andenes">
              <card-anden v-for="item of andenes" :key="item.id" :datos="item" class="anden-card-item" @edit="editAnden"
                @viewInfo="viewAndenInfo"></card-anden>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "src/boot/axios";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import cardAnden from "src/components/andenes/cardAnden.vue";
import modalAnden from "src/components/andenes/modalAnden.vue";
import modalEditAnden from "src/components/andenes/modalEditAnden.vue";
import modalInfoAnden from "src/components/andenes/modalInfoAnden.vue";

onMounted(() => {
  getAllAndenes();
});

let andenes = ref([]);
const getAllAndenes = async () => {
  try {
    const response = await api.get(`convertidora/loadingDocks`);
    if (response.status == 200) {
      andenes.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_anden = ref(false);
let modelAnden = reactive({
  name: "",
  status: 1,
});

const createAnden = () => {
  console.log(andenes.value.length);
  modelAnden.name = `Anden ${andenes.value.length + 1}`;
  modal_anden.value = true;
};

const saveAnden = async () => {
  try {
    const response = await api.post(`convertidora/loadingDocks`, modelAnden);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllAndenes();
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
  modelAnden.name = "";
  modal_anden.value = false;
};

const modal_edit_anden = ref(false);
const selectedAnden = ref(null);

const editAnden = (andenData) => {
  selectedAnden.value = { ...andenData };
  modal_edit_anden.value = true;
};

const modal_info_anden = ref(false);
const selectedAndenInfo = ref(null);

const viewAndenInfo = (andenData) => {
  selectedAndenInfo.value = andenData;
  modal_info_anden.value = true;
};

const closeModalInfo = () => {
  modal_info_anden.value = false;
  selectedAndenInfo.value = null;
};

const closeEditModal = () => {
  modal_edit_anden.value = false;
  selectedAnden.value = null;
};

/**
 * Actualizar el estatus del anden
 *
 * @param andenData
 */
const updateAnden = async (andenData) => {
  try {
    let data = {
      status: andenData.status,
      name: andenData.name,
    };
    const response = await api.put(`convertidora/loadingDocks/${andenData.id}/status`, data);
    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllAndenes();
      closeEditModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al actualizar el anden"
    );
  }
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

// Contenedor de andenes
.andenes-container-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
  }
}

.container-andenes {
  width: 100%;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  padding: 10px;

  .anden-card-item {
    transition: all $transition-speed;

    &:hover {
      transform: translateY(-20px);
      box-shadow: 5px 5px 15px 0px rgba(0, 0, 0, 0.15);
    }
  }

  .item-andenes {
    width: 300px;
    height: 160px;
    background-color: #ffffff;
    border-radius: $card-border-radius;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    transition: all $transition-speed;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(0, 0, 0, 0.05);
    overflow: hidden;

    &:hover {
      transform: translateY(-20px);
      box-shadow: 5px 5px 15px 0px rgba(0, 0, 0, 0.15);
    }

    .anden-icon {
      width: 100px;
      height: 130px;
      display: grid;
      place-items: center;
      background: #fff;
      border: 1px solid $primary;
      border-radius: $card-border-radius;

      img {
        width: 80%;
        transition: transform 0.3s ease;
      }
    }

    &:hover .anden-icon img {
      transform: scale(1.1);
    }

    .anden-content {
      width: 150px;
      height: 140px;
      border-left: 2px dashed $primary;
      position: relative;
      padding: 10px;

      .status {
        position: absolute;
        right: -5px;
        top: 0px;
        font-size: 12px;
        font-weight: 500;
        padding: 4px 8px;
        border-radius: 12px;
      }

      .title-line {
        font-size: 20px;
        font-weight: 600;
        margin-left: 8px;
        margin-bottom: 5px;
        color: $secondary;
        margin-top: 15px;
      }

      .text-desc {
        font-size: 12px;
        margin-left: 8px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        color: $grey-7;
      }

      .btn-actions {
        display: flex;
        justify-content: center;
        width: 100px;
        gap: 8px;
        padding: 2px;
        position: absolute;
        bottom: 2px;
        right: 5px;

        .q-btn {
          transition: all 0.3s ease;

          &:hover {
            transform: scale(1.1);
          }
        }
      }
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-andenes {
    justify-content: center;
  }
}
</style>
