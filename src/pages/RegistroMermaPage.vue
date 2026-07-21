<template>
  <q-page padding class="bg-grey-2">
    <modal-registro-merma :modal="modal_registro" :waste-type="selectedWasteType" :loading="loadingModal"
      @close="closeModal" @save="saveWaste" />

    <div class="row q-col-gutter-md">
      <!-- Header -->
      <div class="col-12">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="row items-center">
              <div class="col-12 col-md-6">
                <div class="text-h5">
                  <q-icon name="mdi-delete-variant" size="32px" class="q-mr-sm" />
                  Registro de Merma
                </div>
                <div class="text-subtitle2 q-mt-xs">
                  Registra la merma del día de producción
                </div>
              </div>
              <div class="col-12 col-md-6 text-right">
                <q-btn color="white" text-color="primary" icon="mdi-refresh" label="Actualizar" @click="loadData"
                  :loading="loading" />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Tipos de Merma -->
      <div class="col-12 col-lg-8">
        <div class="text-h6 text-grey-8 q-mb-md">
          <q-icon name="mdi-format-list-bulleted" class="q-mr-sm" />
          Tipos de Merma del Día
        </div>

        <div v-if="loading" class="row q-col-gutter-md">
          <div class="col-12 col-sm-6 col-md-4" v-for="i in 3" :key="i">
            <q-skeleton height="180px" />
          </div>
        </div>

        <div v-else class="row q-col-gutter-md">
          <div class="col-12 col-sm-6 col-md-4" v-for="waste in wasteTypes" :key="waste.id">
            <q-card class="waste-card cursor-pointer" :class="{ 'has-amount': parseFloat(waste.today_amount_kg) > 0 }"
              @click="openModal(waste)">
              <q-card-section class="text-center">
                <q-icon :name="getWasteIcon(waste.code)" size="48px"
                  :color="parseFloat(waste.today_amount_kg) > 0 ? 'positive' : 'grey-5'" />
                <div class="waste-name q-mt-md">
                  {{ waste.name_spanish }}
                </div>
                <div class="waste-amount q-mt-sm">
                  <span class="amount-value"
                    :class="parseFloat(waste.today_amount_kg) > 0 ? 'text-positive' : 'text-grey-6'">
                    {{ formatAmount(waste.today_amount_kg) }}
                  </span>
                  <span class="amount-unit">Kg</span>
                </div>
                <q-badge v-if="parseFloat(waste.today_amount_kg) > 0" color="positive" class="q-mt-sm">
                  Registrado
                </q-badge>
                <q-badge v-else color="grey-5" class="q-mt-sm">
                  Sin registrar
                </q-badge>
              </q-card-section>

              <q-separator />

              <q-card-actions align="center">
                <q-btn flat :color="parseFloat(waste.today_amount_kg) > 0 ? 'warning' : 'primary'"
                  :icon="parseFloat(waste.today_amount_kg) > 0 ? 'mdi-pencil' : 'mdi-plus'"
                  :label="parseFloat(waste.today_amount_kg) > 0 ? 'Editar' : 'Registrar'" />
              </q-card-actions>
            </q-card>
          </div>
        </div>
      </div>

      <!-- Historial Semanal -->
      <div class="col-12 col-lg-4">
        <div class="text-h6 text-grey-8 q-mb-md">
          <q-icon name="mdi-chart-line" class="q-mr-sm" />
          Historial de la Semana
        </div>

        <q-card>
          <q-card-section>
            <div v-if="loadingHistory" class="text-center q-pa-md">
              <q-spinner color="primary" size="40px" />
            </div>

            <div v-else-if="weekHistory.length === 0" class="text-center q-pa-md text-grey-6">
              <q-icon name="mdi-information-outline" size="48px" />
              <div class="q-mt-sm">No hay registros esta semana</div>
            </div>

            <q-list v-else separator>
              <q-item v-for="item in weekHistory" :key="item.id">
                <q-item-section avatar>
                  <q-avatar :color="getWasteColor(item.code)" text-color="white">
                    <q-icon :name="getWasteIcon(item.code)" />
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label>{{ item.name_spanish }}</q-item-label>
                  <q-item-label caption>
                    {{ formatDateTime(item.created_at) }}
                  </q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-item-label class="text-weight-bold text-positive">
                    {{ formatAmount(item.amount_kg) }} Kg
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>

          <q-separator />

          <q-card-section class="bg-grey-2">
            <div class="row items-center">
              <div class="col">
                <div class="text-subtitle2 text-grey-7">Total Semanal</div>
              </div>
              <div class="col-auto">
                <div class="text-h6 text-positive">
                  {{ totalWeekAmount }} Kg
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
import { ref, onMounted, computed } from "vue";
import { api } from "src/boot/axios";
import { date } from "quasar";

//import components
import modalRegistroMerma from "src/components/Merma/modalRegistroMerma.vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

onMounted(() => {
  loadData();
});

const loading = ref(false);
const loadingHistory = ref(false);
const wasteTypes = ref([]);
const weekHistory = ref([]);

const loadData = async () => {
  await Promise.all([getWasteTypes(), getWeekHistory()]);
};

const getWasteTypes = async () => {
  try {
    loading.value = true;
    const response = await api.get("convertidora/waste");
    if (response.status === 200 || response.status === 201) {
      wasteTypes.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los tipos de merma"
    );
  } finally {
    loading.value = false;
  }
};

const getWeekHistory = async () => {
  try {
    loadingHistory.value = true;
    const response = await api.get("convertidora/waste/historyWeek");
    if (response.status === 200 || response.status === 201) {
      weekHistory.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar el historial semanal"
    );
  } finally {
    loadingHistory.value = false;
  }
};

// Modal
const modal_registro = ref(false);
const loadingModal = ref(false);
const selectedWasteType = ref(null);

const openModal = (waste) => {
  selectedWasteType.value = { ...waste };
  modal_registro.value = true;
};

const saveWaste = async (data) => {
  try {
    loadingModal.value = true;
    let response;

    if (parseFloat(selectedWasteType.value.today_amount_kg) > 0) {
      // Editar
      response = await api.put(
        `convertidora/waste/${selectedWasteType.value.id}`,
        data
      );
    } else {
      // Crear
      response = await api.post("convertidora/waste", data);
    }

    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message || "Merma registrada correctamente"
      );
      loadData();
      closeModal();
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      e.response?.data?.message || "Error al registrar la merma"
    );
  } finally {
    loadingModal.value = false;
  }
};

const closeModal = () => {
  selectedWasteType.value = null;
  modal_registro.value = false;
};

// Computed
const totalWeekAmount = computed(() => {
  return weekHistory.value
    .reduce((sum, item) => sum + parseFloat(item.amount_kg || 0), 0)
    .toFixed(2);
});

// Helpers
const formatAmount = (amount) => {
  if (!amount || parseFloat(amount) === 0) return "0.00";
  return parseFloat(amount).toFixed(2);
};

const formatDateTime = (dateString) => {
  if (!dateString) return "";
  return date.formatDate(dateString, "DD/MM/YYYY HH:mm");
};

const getWasteIcon = (code) => {
  const icons = {
    setup_waste: "mdi-cog-sync",
    process_waste: "mdi-factory",
    scrap_waste: "mdi-delete-empty",
  };
  return icons[code] || "mdi-delete-variant";
};

const getWasteColor = (code) => {
  const colors = {
    setup_waste: "blue",
    process_waste: "orange",
    scrap_waste: "red",
  };
  return colors[code] || "grey";
};
</script>

<style lang="scss" scoped>
.waste-card {
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }

  &.has-amount {
    border-color: #21ba45;
  }
}

.waste-name {
  font-size: 16px;
  font-weight: 600;
  color: #424242;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.waste-amount {
  .amount-value {
    font-size: 32px;
    font-weight: 700;
  }

  .amount-unit {
    font-size: 16px;
    color: #757575;
    margin-left: 4px;
  }
}
</style>
