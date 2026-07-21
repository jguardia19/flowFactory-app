<template>
  <q-page padding>
    <modal-add-line-production :modal="modal_line" :datos="modelProductionLine" :action="action" :title="titleModal"
      @close="closeModalCreate" @save="saveProductionLine" @updated="updatedProductionLine"></modal-add-line-production>
    <modal-history-line-production :modal="modal_history" :lineData="selectedLine"
      @close="closeModalHistory"></modal-history-line-production>

    <div class="row q-mb-sm">
      <div class="col-6">
        <p style="font-size: 20px" class="text-secondary">
          <q-icon name="mdi-file-tree"></q-icon>
          Lineas de Produccion
          <q-chip color="secondary" text-color="white">
            {{ ProductionLines.length }}
          </q-chip>
        </p>
      </div>
      <div class="col-6" align="right">
        <q-btn color="primary" label="Crear Linea de producción" icon-right="mdi-plus"
          @click="createLineProduction()"></q-btn>
      </div>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="container-line-production">
          <card-line-production v-for="item of ProductionLines" :key="item.id" :datos="item"
            @viewDetail="viewInformation" @viewHistory="viewLineHistory"></card-line-production>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { ref, reactive, onMounted, computed } from "vue";

//import components
import cardLineProduction from "src/components/LineaProduccion/cardLineProduction.vue";
import modalAddLineProduction from "src/components/LineaProduccion/modalAddLineProduction.vue";
import modalHistoryLineProduction from "src/components/LineaProduccion/modalHistoryLineProduction.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore()

onMounted(() => {
  getAllProductionLines();
});

let ProductionLines = ref([]);
const getAllProductionLines = async () => {
  try {
    const response = await api.get(
      `convertidora/productLines`
    );
    if (response.status == 200) {
      ProductionLines.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_line = ref(false);
const action = ref("");
const titleModal = computed(() => {
  return action.value === "add" ? "Crear Linea de Produccion" : "Editar Linea de Produccion";
});
let modelProductionLine = reactive({
  name: "",
  description: "",
  status: 1,
});

const createLineProduction = () => {
  action.value = "add";
  modal_line.value = true;
};

const saveProductionLine = async () => {
  try {
    const response = await api.post(
      `convertidora/productLines`,
      modelProductionLine
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllProductionLines();
      closeModalCreate();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const viewInformation = (item) => {
  action.value = "edit";
  idEdit.value = item.value.id;
  modelProductionLine.name = item.value.name;
  modelProductionLine.description = item.value.description;
  modelProductionLine.status = item.value.status;
  modal_line.value = true;
};

const idEdit = ref(null);
const updatedProductionLine = async () => {
  try {
    const response = await api.put(
      `convertidora/productLines/${idEdit.value}`,
      modelProductionLine
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification("success", "mdi-check-circle", response.data.message)
      getAllProductionLines();
      closeModalCreate();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification("error", "mdi-alert", e.response.data.message)
  }
};

const closeModalCreate = () => {
  modelProductionLine.name = "";
  modelProductionLine.description = "";
  modal_line.value = false;
};

const modal_history = ref(false);
const selectedLine = ref(null);

const viewLineHistory = (lineData) => {
  selectedLine.value = lineData;
  modal_history.value = true;
};

const closeModalHistory = () => {
  modal_history.value = false;
  selectedLine.value = null;
};
</script>

<style lang="scss">
.container-line-production {
  width: 100%;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 30px;

  .item-line-production {
    width: 360px;
    height: 160px;
    background-color: #fefefe;
    border-radius: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    transition: all 0.5s;

    &:hover {
      transform: translateY(-20px);
      box-shadow: 5px 5px 5px 0px #9a9a9a;
    }

    .line-production-icon {
      width: 120px;
      height: 130px;
      display: grid;
      place-items: center;

      img {
        width: 100%;
      }
    }

    .line-production-content {
      width: 200px;
      height: 140px;
      border-left: 2px dashed $primary;
      position: relative;

      .status {
        margin-left: 130px;
      }

      .title-line {
        font-size: 20px;
        font-weight: 600;
        margin-left: 8px;
        margin-bottom: 5px;
        color: $secondary;
        width: 180px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

      }

      .text-desc {
        font-size: 12px;
        margin-left: 8px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      .container-actions {
        position: absolute;
        bottom: 0px;
        right: 10px;
        display: flex;
        gap: 5px;
      }

      .btn-ver {
        width: 100%;
        margin-left: 5px;
        margin-bottom: 10px;
        border-radius: 20px;
        font-weight: 500;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
      }
    }
  }
}
</style>
