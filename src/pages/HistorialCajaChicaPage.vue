<template>
  <q-page padding>
    <modal-edit-caja-chica :modal="modal_edit" :datos="modelEdit" :loading="loadingEdit" @close="closeModalEdit"
      @save="updateMovimiento" />

    <modal-delete-caja-chica :modal="modal_delete" :datos="modelDelete" :loading="loadingDelete"
      @close="closeModalDelete" @confirm="deleteMovimiento" />

    <div class="row q-col-gutter-md">
      <!-- Header -->
      <div class="col-12">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="row items-center">
              <div class="col-12 col-md-6">
                <div class="text-h5">
                  <q-btn flat round dense icon="mdi-arrow-left" color="white" @click="$router.back()" class="q-mr-sm">
                    <q-tooltip class="bg-white text-primary">
                      Regresar
                    </q-tooltip>
                  </q-btn>
                  <q-icon name="mdi-history" size="32px" class="q-mr-sm" />
                  Historial de Caja Chica
                </div>
                <div class="text-subtitle2 q-mt-xs">
                  Registro de movimientos de caja chica
                </div>
              </div>
              <div class="col-12 col-md-6 text-right">
                <q-btn color="white" text-color="primary" icon="mdi-refresh" label="Actualizar"
                  @click="getHistoryCajaChica(null)" :loading="loading" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tabla de historial -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <table-historial-caja-chica :historial="historyCajaChica" :loading="loading"
              @filterByDate="getHistoryCajaChica" @edit="openEditModal" @delete="openDeleteModal" />
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import { api } from "src/boot/axios";

//import components
import tableHistorialCajaChica from "src/components/CajaChica/tableHistorialCajaChica.vue";
import modalEditCajaChica from "src/components/CajaChica/modalEditCajaChica.vue";
import modalDeleteCajaChica from "src/components/CajaChica/modalDeleteCajaChica.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

onMounted(() => {
  getHistoryCajaChica();
});

const loading = ref(false);
let historyCajaChica = ref([]);

const getHistoryCajaChica = async (date = null) => {
  try {
    loading.value = true;
    let url = `convertidora/cashBalance/history`;

    if (date) {
      url += `?date=${date}`;
    }

    const response = await api.get(url);
    if (response.status == 200 || response.status == 201) {
      historyCajaChica.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar el historial de caja chica"
    );
  } finally {
    loading.value = false;
  }
};

// Modal de edición
const modal_edit = ref(false);
const loadingEdit = ref(false);
let modelEdit = reactive({
  id: null,
  type_transaction: "",
  amount: null,
  reference: "",
});

const openEditModal = (item) => {
  modelEdit.id = item.id;
  modelEdit.type_transaction = item.type_transaction;
  modelEdit.amount = parseFloat(item.amount);
  modelEdit.reference = item.reference || "";
  modal_edit.value = true;
};

const updateMovimiento = async () => {
  try {
    loadingEdit.value = true;
    const response = await api.put(
      `convertidora/cashBalance/${modelEdit.id}`,
      {
        amount: modelEdit.amount,
        reference: modelEdit.reference,
      }
    );

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message || "Movimiento actualizado correctamente"
      );
      getHistoryCajaChica();
      closeModalEdit();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al actualizar el movimiento"
    );
  } finally {
    loadingEdit.value = false;
  }
};

const closeModalEdit = () => {
  modelEdit.id = null;
  modelEdit.type_transaction = "";
  modelEdit.amount = null;
  modelEdit.reference = "";
  modal_edit.value = false;
};

// Modal de eliminación
const modal_delete = ref(false);
const loadingDelete = ref(false);
let modelDelete = reactive({
  id: null,
  type_transaction: "",
  amount: null,
  reference: "",
});

const openDeleteModal = (item) => {
  modelDelete.id = item.id;
  modelDelete.type_transaction = item.type_transaction;
  modelDelete.amount = item.amount;
  modelDelete.reference = item.reference;
  modal_delete.value = true;
};

const deleteMovimiento = async () => {
  try {
    loadingDelete.value = true;
    const response = await api.delete(
      `convertidora/cashBalance/${modelDelete.id}`
    );

    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message || "Movimiento eliminado correctamente"
      );
      getHistoryCajaChica();
      closeModalDelete();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al eliminar el movimiento"
    );
  } finally {
    loadingDelete.value = false;
  }
};

const closeModalDelete = () => {
  modelDelete.id = null;
  modelDelete.type_transaction = "";
  modelDelete.amount = null;
  modelDelete.reference = "";
  modal_delete.value = false;
};
</script>

<style lang="scss" scoped>
.q-page {
  background-color: #f5f5f5;
}
</style>
