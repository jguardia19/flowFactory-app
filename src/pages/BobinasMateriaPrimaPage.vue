<template>
  <q-page padding class="bg-grey-2">
    <modal-add-boninas :modal="modal_materia_prima" :datos="objectMateriaPrima" :bobina="itemBobina" @add="addBobina"
      @close="closeModal" @save="createMateriaPrima" @delete="deleteBobina"></modal-add-boninas>

    <div class="row q-col-gutter-md">
      <!-- Header con búsqueda y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="col-12 col-md-4 col-sm-6 col-lg-4">
                <div class="text-h5 text-weight-bold text-primary">
                  <q-icon name="mdi-roll" size="32px" class="q-mr-sm" />
                  Bobinas de Materia Prima
                </div>
              </div>
              <div class="col-12 col-md-8 col-sm-6 col-lg-8">
                <div class="row items-center">
                  <div class="col-12 col-md-6">
                    <q-input label="Buscar Bobinas" outlined v-model="searchQuery" class="search-input">
                      <template v-slot:prepend>
                        <q-icon name="mdi-magnify" />
                      </template>
                      <template v-slot:append>
                        <q-icon name="close" @click="searchQuery = ''" class="cursor-pointer" v-if="searchQuery" />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-6 text-right q-mt-sm q-mt-md-none">
                    <q-btn label="Crear Materia Prima" color="secondary" icon-right="mdi-plus-circle" class="create-btn"
                      @click="addMateria()"></q-btn>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de bobinas -->
      <div class="col-8">
        <q-card class="bobinas-container-card">
          <q-card-section>
            <div class="text-h6 q-mb-md">
              <q-icon name="mdi-roll-paper" size="24px" class="q-mr-sm text-secondary" />
              Inventario de Bobinas
              <q-chip color="primary" text-color="white" class="q-ml-sm">
                {{ filteredData.length }}
              </q-chip>
            </div>

            <div v-if="showMessage" class="empty-state">
              <q-icon name="mdi-roll-off" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No hay bobinas disponibles
              </div>
            </div>

            <div v-else class="container-materia">
              <item-material-bobina v-for="item of filteredData" :key="item.id" :data="item"
                class="bobina-item"></item-material-bobina>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de historial -->
      <div class="col-4">
        <q-card class="history-card">
          <q-card-section>
            <div class="text-h6">
              <q-icon name="mdi-history" size="24px" class="q-mr-sm text-secondary" />
              Historial de Ingreso de Materia Prima
            </div>
            <table-historial :historial="historyMateria" class="q-mt-sm"></table-historial>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { api } from "src/boot/axios";

//import components
import modalAddBoninas from "src/components/MateriaPrima/modalAddBobinas.vue";
import tableHistorial from "src/components/MateriaPrima/tableHistorial.vue";
import itemMaterialBobina from "src/components/MateriaPrima/itemMaterialBobina.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import composable
import { useFilterData } from "src/composables/useFilterData";

onMounted(() => {
  getAllMateriaPrima();
  getAllHistorial();
  getAllProviderDischarge(1)
});

let materiaPrima = ref([]);
const { searchQuery, filteredData } = useFilterData(materiaPrima, [
  "code",
  "weight",
  "wide",
  "caliber",
  "layer",
]);

const showMessage = computed(() => {
  return filteredData.value.length === 0;
});

const getAllMateriaPrima = async () => {
  try {
    const response = await api.get(`convertidora/rawMaterialsCoils`);
    if (response.status == 200 || response.status == 201) {
      materiaPrima.value = response.data;
    }
  } catch (e) {
    console.log(e);
  }
};

let historyMateria = ref([]);
const getAllHistorial = async () => {
  try {
    const response = await api.get(`convertidora/historyMaterials`);
    if (response.status == 200 || response.status == 201);
    historyMateria.value = response.data;
  } catch (e) {
    console.log(e);
  }
};

const modal_materia_prima = ref(false);
const accion = ref("");
let objectMateriaPrima = reactive({
  num_bl: "",
  received: 0,
  num_coil: 0,
  bobinas: [],
});

const addMateria = () => {
  modal_materia_prima.value = true;
};

const itemBobina = reactive({
  weight: null,
  wide: null,
  caliper: null,
  layer: null,
});

const addBobina = (item) => {
  objectMateriaPrima.bobinas.push({
    index: objectMateriaPrima.bobinas.length + 1,
    weight: parseFloat(item.weight),
    wide: parseFloat(item.wide),
    caliper: `${item.caliper}g`,
    layer: parseFloat(item.layer),
    code: generarCodigoOrden(),
  });
  itemBobina.weight = null;
};

const generarCodigoOrden = () => {
  const now = new Date();

  const anio = now.getFullYear();
  const anitodigits = anio.toString().slice(-2);
  const mes = String(now.getMonth() + 1).padStart(2, "0");
  const dia = String(now.getDate()).padStart(2, "0");
  const hora = String(now.getHours()).padStart(2, "0");
  const minutos = String(now.getMinutes()).padStart(2, "0");
  const segundos = String(now.getSeconds()).padStart(2, "0");

  const codigo = `${anitodigits}${mes}${dia}${hora}${minutos}${segundos}`;
  return codigo;
};
2510061613050
2510061613135
2510061613159
const closeModal = () => {
  objectMateriaPrima.num_bl = "";
  objectMateriaPrima.bobinas = [];
  modal_materia_prima.value = false;
};

async function createMateriaPrima() {
  try {
    objectMateriaPrima.num_coil = objectMateriaPrima.bobinas.length;
    const response = await api.post(
      "convertidora/rawMaterialsCoils",
      objectMateriaPrima
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllMateriaPrima();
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
}

const deleteBobina = (row) => {
  const index = objectMateriaPrima.bobinas.findIndex((b) => b.index === row.index);
  objectMateriaPrima.bobinas.splice(index, 1);
};

let providers = ref([])
const getAllProviderDischarge = async (id) => {
  try {
    const response = await api.get(`convertidora/${id}/typeDischarge`)
    if (response.status == 200 || response.status == 201) {
      providers.value = response.data
    }
    console.log(response.data)
  } catch (e) {
    console.log(e)
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response.data.message
    );
  }
}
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

// Contenedor de bobinas
.bobinas-container-card,
.history-card {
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

.container-materia {
  width: 100%;
  height: 600px;
  margin-top: 15px;
  padding: 16px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 25px;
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

  .bobina-item {
    transition: all $transition-speed;

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-materia {
    justify-content: center;
  }
}
</style>
