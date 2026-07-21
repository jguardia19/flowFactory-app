<template>
  <q-page padding class="bg-grey-2">
    <modal-create-bolsa-empaque :modal="modal_create_bolsa" :datos="modelObjectPacking" :action="accion"
      :title="titleModal" @close="closeModalCreate" @save="createPackingns"></modal-create-bolsa-empaque>

    <modal-add-bolsa-empaque :modal="modal_add" :datos="modelObjectAddBolsa" :paquete="packageSelect"
      @close="closeModalAdd" @save="addBolsaEmpaqueInventario"></modal-add-bolsa-empaque>

    <!-- Header con búsqueda y botón de creación -->
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center">
              <div class="col-12 col-md-4 col-sm-6 col-lg-4">
                <div class="text-h5 text-weight-bold text-primary q-mb-md q-mb-md-none">
                  <q-icon name="mdi-package-variant" size="32px" class="q-mr-sm" />
                  Bolsas y Empaques
                </div>
              </div>
              <div class="col-12 col-md-8 col-sm-6 col-lg-8">
                <div class="row items-center">
                  <div class="col-12 col-md-6">
                    <q-input label="Buscar Bolsa/empaques" outlined v-model="searchQuery" class="search-input"
                      bg-color="white">
                      <template v-slot:prepend>
                        <q-icon name="mdi-magnify" />
                      </template>
                      <template v-slot:append>
                        <q-icon name="close" @click="searchQuery = ''" class="cursor-pointer" v-if="searchQuery" />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-6 text-right q-mt-sm q-mt-md-none">
                    <q-btn label="Descargar Auditoria" class="btn-download-audit q-mr-sm" icon="mdi-tray-arrow-down"
                      :loading="downloadingAudit" @click="downloadAudit()" />
                    <q-btn label="Crear Bolsa/Caja" color="secondary" icon-right="mdi-plus-circle" class="create-btn"
                      @click="createPacking()"></q-btn>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de bolsas y empaques -->
      <div class="col-8">
        <q-card class="packaging-container-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-package-variant-closed" size="24px" class="q-mr-sm text-secondary" />
              Inventario de Bolsas y Empaques
            </div>

            <div v-if="filteredData.length === 0" class="empty-state">
              <q-icon name="mdi-package-variant-remove" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No se encontraron bolsas o empaques
              </div>
            </div>

            <div v-else class="container-bolsas">
              <item-packaging v-for="item of filteredData" :key="item.id" :data="item"
                @click="addBolsaEmpaque(item)"></item-packaging>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de historial -->
      <div class="col-4">
        <q-card class="history-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-history" size="24px" class="q-mr-sm text-secondary" />
              Historial de Bolsas y Cajas
            </div>

            <table-historial-packagings :historial="historialBolsas"></table-historial-packagings>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { api } from "src/boot/axios";
import { computed, onMounted, reactive, ref } from "vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalCreateBolsaEmpaque from "src/components/BolsasEmpaques/modalCreateBolsaEmpaque.vue";
import modalAddBolsaEmpaque from "src/components/BolsasEmpaques/modalAddBolsaEmpaque.vue";
import tableHistorialPackagings from "src/components/BolsasEmpaques/tableHistorialPackagings.vue";
import itemPackaging from "src/components/BolsasEmpaques/itemPackaging.vue";

//import composable
import { useFilterData } from "src/composables/useFilterData";

onMounted(() => {
  getAllPacking();
  getAllHistoryBolsas();
});

let packagings = ref([]);

const { searchQuery, filteredData } = useFilterData(packagings, [
  "code",
  "name",
  "amount",
]);

const getAllPacking = async () => {
  try {
    const response = await api.get(`convertidora/packagings`);
    if (response.status == 200) {
      packagings.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let historialBolsas = ref([]);
const downloadingAudit = ref(false);

const downloadAudit = async () => {
  try {
    downloadingAudit.value = true;
    const response = await api.get("convertidora/reports/packagingAudit", {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const date = new Date().toISOString().slice(0, 10);
    link.setAttribute("download", `Auditoria-Bolsas-Empaques-${date}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Error al descargar auditoría:", e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al descargar la auditoría"
    );
  } finally {
    downloadingAudit.value = false;
  }
};

const getAllHistoryBolsas = async () => {
  try {
    const response = await api.get(`convertidora/historyPackagings`);
    if (response.status == 200) {
      historialBolsas.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

const modal_create_bolsa = ref(false);
const accion = ref("");

const titleModal = computed(() => {
  return accion.value === "create"
    ? "Crear Bolsa o Caja"
    : "Editar Bolsa o Caja";
});

let modelObjectPacking = reactive({
  nombre: "",
  codigo: "",
  type: null,
  status: 1,
});

const createPacking = () => {
  accion.value = "create";
  modal_create_bolsa.value = true;
};

//create
async function createPackingns() {
  try {
    const response = await api.post(
      "convertidora/packagings",
      modelObjectPacking
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllPacking();
      closeModalCreate();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
}

const closeModalCreate = () => {
  accion.value = "";
  modelObjectPacking.codigo = "";
  modelObjectPacking.nombre = "";
  modelObjectPacking.type = null;
  modal_create_bolsa.value = false;
};

let modelObjectAddBolsa = reactive({
  amount: 0,
  id_package: null,
});

const modal_add = ref(false);
let packageSelect = reactive({});
const addBolsaEmpaque = (item) => {
  modelObjectAddBolsa.id_package = item.id_package;
  packageSelect = Object.assign({}, item);
  modal_add.value = true;
};

const addBolsaEmpaqueInventario = async () => {
  try {
    modelObjectAddBolsa.amount = parseFloat(modelObjectAddBolsa.amount);
    const response = await api.post(
      `convertidora/addPackage`,
      modelObjectAddBolsa
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllPacking();
      getAllHistoryBolsas();
      closeModalAdd();
    }
  } catch (e) {
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
    console.log(e);
  }
};

const closeModalAdd = () => {
  modelObjectAddBolsa.id_package = null;
  modelObjectAddBolsa.amount = 0;
  packageSelect = {};
  modal_add.value = false;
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

  .search-input {
    border-radius: 8px;

    .q-field__control {
      height: 46px;
    }
  }

  .create-btn {
    height: 46px;
    font-weight: 500;
    border-radius: 23px;
    padding: 0 20px;
  }
}

// Contenedor de bolsas y empaques
.packaging-container-card,
.history-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow-y: auto;
  height: 70vh;

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
  }
}

.container-bolsas {
  width: 100%;
  height: 70vh;
  margin-top: 15px;
  padding: 16px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 16px;
  background-color: #f5f5f5;
  border-radius: $card-border-radius;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
}

// Responsive
@media (max-width: 768px) {
  .container-bolsas {
    justify-content: center;
  }

  .packaging-item {
    width: 100%;
    max-width: 280px;
  }
}
</style>
