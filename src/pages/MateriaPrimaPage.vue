<template>
  <q-page padding class="bg-grey-3">
    <modal-create-materia-prima
      :modal="modal_materia_prima"
      :title="titleModal"
      :action="accion"
      :datos="objectMateriaPrima"
      @close="closeModal"
      @save="createMateriaPrima"
    ></modal-create-materia-prima>

    <modal-add-materia-prima
      :modal="modal_add_materia"
      :datos="objectModelAdd"
      :materia="materiaSelected"
      @close="closeModalAdd"
      @save="addMateriaPrima"
    ></modal-add-materia-prima>

    <div class="row">
      <div class="col-12 col-md-4 col-sm-6 col-lg-4">
        <q-input label="Buscar Materia prima" outlined v-model="searchQuery">
          <template v-slot:prepend>
            <q-icon name="mdi-magnify" />
          </template>
          <template v-slot:append>
            <q-icon
              name="close"
              @click="searchQuery = ''"
              class="cursor-pointer"
            />
          </template>
        </q-input>
      </div>
      <div class="col-12 col-md-8 col-sm-6 col-lg-8 text-right">
        <q-btn
          label="Crear Materia Prima"
          color="primary"
          icon-right="mdi-plus"
          class="q-mt-md"
          @click="addMateria()"
        ></q-btn>
      </div>
    </div>
    <div class="row">
      <div class="col-12">
        <p v-if="showMessage">No hay datos disponibles</p>

        <div class="container-materia">
          <div
            class="container-materia__item-card"
            v-for="(item, index) of filteredData"
            :key="index"
            @click="addCantidadMateria(item)"
          >
            <div class="container-materia__item-card__title-product">
              <q-icon name="mdi-sack"></q-icon> <span> {{ item.code }} </span>
            </div>
            <q-btn
              flat
              round
              icon="mdi-pencil"
              class="container-materia__item-card__btn-edit"
            ></q-btn>
            <q-btn
              flat
              round
              icon="mdi-delete"
              class="container-materia__item-card__btn-delete"
              @click="deleteItem(item)"
            ></q-btn>
            <div class="container-materia__item-card__description">
              <q-icon name="mdi-weight-kilogram"></q-icon>
              <span v-if="item.amount">{{ item.amount }}</span>
              <span v-else>0</span> Kg
            </div>
          </div>
        </div>

        <div class="col-12">
          <h6 style="margin: 5px 0px">Historial de Ingreso de Materia Prima</h6>

          <table-historial :historial="historyMateria"></table-historial>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { api } from "src/boot/axios";

//import components
import modalCreateMateriaPrima from "src/components/MateriaPrima/modalCreateMateriaPrima.vue";
import modalAddMateriaPrima from "src/components/MateriaPrima/modalAddMateriaPrima.vue";
import tableHistorial from "src/components/MateriaPrima/tableHistorial.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import composable
import { useFilterData } from "src/composables/useFilterData";

onMounted(() => {
  getAllMateriaPrima();
  getAllHistorial();
});

let materiaPrima = ref([]);
const { searchQuery, filteredData } = useFilterData(materiaPrima, [
  "code",
  "name",
]);
const getAllMateriaPrima = async () => {
  try {
    const response = await api.get(`convertidora/rawMaterials`);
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
  codigo: "",
  nombre: "",
  typeUnit: null,
  status: 1,
});

const titleModal = computed(() => {
  return accion.value === "create"
    ? "Crear Materia Prima"
    : "Editar Materia Prima";
});

const showMessage = computed(() => {
  return materiaPrima.value.length > 0 ? false : true;
});

const addMateria = () => {
  accion.value = "create";
  modal_materia_prima.value = true;
};

const closeModal = () => {
  objectMateriaPrima.codigo = "";
  objectMateriaPrima.nombre = "";
  objectMateriaPrima.status = 1;
  delete objectMateriaPrima.id;
  delete objectMateriaPrima.provider_id;
  delete objectMateriaPrima.created_at;
  delete objectMateriaPrima.updated_at;
  delete objectMateriaPrima.delete_at;
  modal_materia_prima.value = false;
};

const editedMateria = (materia) => {
  console.log(materia);
  objectMateriaPrima = { ...materia };
  accion.value = "edit";
  modal_materia_prima.value = true;
};

async function createMateriaPrima() {
  try {
    const response = await api.post(
      "convertidora/rawMaterials",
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

const modal_add_materia = ref(false);
const materiaSelected = reactive({});
let objectModelAdd = reactive({
  id_materia: null,
  amount: 0,
  num_vl: "",
});

const addCantidadMateria = (item) => {
  materiaSelected.name = item.name;
  materiaSelected.code = item.code;
  objectModelAdd.id_materia = item.id_materia;
  modal_add_materia.value = true;
};

const addMateriaPrima = async () => {
  try {
    const response = await api.post(`convertidora/addMaterial`, objectModelAdd);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllMateriaPrima();
      getAllHistorial();
      closeModalAdd();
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

const closeModalAdd = () => {
  objectModelAdd.amount = 0;
  objectModelAdd.num_vl = "";
  modal_add_materia.value = false;
};
</script>

<style lang="scss">
.container-materia {
  width: 100%;
  height: 70%;
  margin-top: 15px;
  padding: 12px;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 7px;
  background-color: #d9d7d7;
  border-radius: 8px;
  border-bottom: 1px solid #d3d3d3;
  overflow-y: scroll;

  &::-webkit-scrollbar {
    display: none;
  }

  &__item-card {
    width: 210px;
    height: 80px;
    background-color: $primary;
    border-radius: 8px;
    box-shadow: -1px 0px 11px 1px #d3d3d3;
    cursor: pointer;
    transition: all 0.5s;
    position: relative;

    &__title-product {
      width: 80%;
      background-color: $yellow_horizon;
      margin: 10px auto;
      text-align: center;
      border-radius: 8px;
      color: #fff;
    }

    &__btn-edit {
      position: absolute;
      left: -2px;
      color: $warning;
    }

    &__btn-delete {
      position: absolute;
      right: 5px;
      color: $negative;
    }

    &__description {
      width: 100%;
      text-align: center;
      margin-top: 12px;
      color: #02222a;
    }

    &:hover {
      transform: translateY(-10px);
      border: 1px solid #02222a;
      background-color: #859ea4;
    }
  }
}
</style>
