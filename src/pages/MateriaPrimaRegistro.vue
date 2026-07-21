<template>
  <q-page padding class="bg-grey-2">
    <modal-confirm :modal="modalConfirm" :text="textModal" :action="actionModal" @close="closeModalConfirm"
      @saveCoil="saveExtractCoil" @saveReturn="saveReturnCoil" @saveReceive="saveRecivedContainer" />

    <div class="row q-col-gutter-md">
      <!-- Header -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="col-12 col-md-6">
                <div class="text-h5 text-weight-bold text-primary">
                  <q-icon name="mdi-package-variant" size="32px" class="q-mr-sm" />
                  Registro de Materia Prima
                </div>
                <div class="text-subtitle2 text-grey-7 q-mt-xs">
                  Gestión de bobinas agrupadas por contenedor
                </div>
              </div>
              <div class="col-12 col-md-6">
                <div class="row items-center justify-end">
                  <div class="col-12 col-md-8">
                    <q-input label="Buscar por contenedor o código" outlined v-model="searchQuery" class="search-input">
                      <template v-slot:prepend>
                        <q-icon name="mdi-magnify" />
                      </template>
                      <template v-slot:append>
                        <q-icon name="close" @click="searchQuery = ''" class="cursor-pointer" v-if="searchQuery" />
                      </template>
                    </q-input>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Estadísticas -->
      <div class="col-12">
        <div class="row">
          <div class="col-12 col-md-3 q-px-sm">
            <q-card class="stats-card">
              <q-card-section class="text-center">
                <q-icon name="mdi-truck-cargo-container" size="32px" color="primary" />
                <div class="text-h6 q-mt-sm">{{ totalContainers }}</div>
                <div class="text-caption text-grey-7">Contenedores</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card class="stats-card">
              <q-card-section class="text-center">
                <q-icon name="mdi-movie-roll" size="32px" color="secondary" />
                <div class="text-h6 q-mt-sm">{{ totalBobinas }}</div>
                <div class="text-caption text-grey-7">Total Bobinas</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card class="stats-card">
              <q-card-section class="text-center">
                <q-icon name="mdi-weight-kilogram" size="32px" color="positive" />
                <div class="text-h6 q-mt-sm">{{ totalWeight.toLocaleString() }}</div>
                <div class="text-caption text-grey-7">Kg Total</div>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-12 col-md-3 q-px-sm">
            <q-card class="stats-card">
              <q-card-section class="text-center">
                <q-icon name="mdi-check-circle" size="32px" color="warning" />
                <div class="text-h6 q-mt-sm">{{ availableBobinas }}</div>
                <div class="text-caption text-grey-7">Disponibles</div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>

      <!-- Lista de contenedores -->
      <div class="col-12">
        <div v-if="filteredContainers.length === 0" class="empty-state">
          <q-card class="text-center q-pa-xl">
            <q-icon name="mdi-package-variant-remove" size="64px" color="grey-5" />
            <div class="text-h6 text-grey-7 q-mt-md">
              No hay registros de materia prima
            </div>
            <div class="text-subtitle2 text-grey-6">
              Los contenedores aparecerán aquí cuando se registren
            </div>
          </q-card>
        </div>

        <div v-else class="containers-grid">
          <container-card v-for="container in filteredContainers" :key="container.num_container" :container="container"
            @view-details="viewContainerDetails" @toggle-received="toggleReceived" />
        </div>
      </div>
    </div>

    <!-- Modal de detalles del contenedor (temporal) -->
    <q-dialog v-model="showDetailsModal" persistent>
      <q-card style="width: 1000px; max-width: 95vw">
        <q-card-section class="bg-primary text-white">
          <div class="row items-center justify-between">
            <div class="text-h6">
              <q-icon name="mdi-package-variant-closed" class="q-mr-sm" />
              N° de BL: {{ selectedContainer?.num_container }}
            </div>
            <q-btn flat round icon="mdi-close" @click="closeDetailsModal" />
          </div>
        </q-card-section>
        <q-card-section v-if="selectedContainer">
          <q-table :rows="selectedContainer.bobinas" :columns="[
            { name: 'code', align: 'left', label: 'Código', field: 'code' },
            { name: 'extract', align: 'left', label: 'Status', field: 'extrac' },
            { name: 'weight', align: 'center', label: 'Peso (Kg)', field: 'weight' },
            { name: 'wide', align: 'center', label: 'Ancho (cm)', field: 'wide' },
            { name: 'caliber', align: 'center', label: 'Calibre', field: 'caliber' },
            { name: 'layer', align: 'center', label: 'Capas', field: 'layer' },
            { name: 'actions', align: 'center', label: 'Acciones', field: 'actions' }
          ]" row-key="id" :pagination="{ rowsPerPage: 10 }">
            <template v-slot:body-cell-extract="props">
              <q-td :props="props">
                <q-chip :color="props.row.extracted === 0 ? 'positive' : 'negative'" text-color="white" size="sm">
                  {{ props.row.extracted === 0 ? 'Disponible' : 'Extraída' }}
                </q-chip>
              </q-td>
            </template>
            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <q-btn flat round color="primary" icon="mdi-arrow-down-bold-circle"
                  @click="confirmExtracCoil(props.row)" v-if="props.row.extracted === 0"
                  :disable="selectedContainer?.received === 0">
                  <q-tooltip>Extraer bobina</q-tooltip>
                </q-btn>
                <q-btn flat round color="negative" icon="mdi-arrow-left-circle" v-if="props.row.extracted === 1"
                  @click="confirmReturnCoil(props.row)">
                  <q-tooltip>Devolver bobina</q-tooltip>
                </q-btn>
              </q-td>
            </template>
          </q-table>
        </q-card-section>
        <q-card-actions align="right" class="q-pb-md">
          <a :href="`${API_URL}convertidora/reports/barcodesCoil/${selectedContainer.id_register}`" target="_blank">
            <q-btn label="Imprimir Codigos" color="primary" @click="closeDetailsModal" icon-right="mdi-printer" />
          </a>
          <q-btn label="Recibir Bobinas" color="positive" class="q-ml-md" icon-right="mdi-check-circle"
            :disable="selectedContainer.received === 1" @click="confirmReceiveContainer" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from 'src/boot/axios';

// Importar store
import { useNotificationAppStore } from 'src/stores/notificationApp-store';

// Importar componentes
import ContainerCard from 'src/components/MateriaPrima/ContainerCard.vue';
import ModalConfirm from 'src/components/MateriaPrima/ModalConfirm.vue';

const notification = useNotificationAppStore();

// Estado reactivo
const bobinas = ref([]);
const searchQuery = ref('');
const showDetailsModal = ref(false);
const selectedContainer = ref(null);
const API_URL = ref('');

// Computed properties
const groupedByContainer = computed(() => {
  const groups = {};
  bobinas.value.forEach(bobina => {
    const container = bobina.num_container;
    const idRegister = bobina.registerId;
    const received = bobina.received;
    if (!groups[container]) {
      groups[container] = {
        num_container: container,
        id_register: idRegister,
        received: received,
        bobinas: [],
        total_weight: 0,
        total_bobinas: 0,
        received: bobina.received,
        created_at: bobina.created_at
      };
    }
    groups[container].bobinas.push(bobina);
    groups[container].total_weight += bobina.weight;
    groups[container].total_bobinas++;
  });
  return Object.values(groups);
});

const filteredContainers = computed(() => {
  if (!searchQuery.value) return groupedByContainer.value;

  const query = searchQuery.value.toLowerCase();
  return groupedByContainer.value.filter(container =>
    container.num_container.toLowerCase().includes(query) ||
    container.bobinas.some(bobina =>
      bobina.code.toLowerCase().includes(query)
    )
  );
});

const totalContainers = computed(() => groupedByContainer.value.length);
const totalBobinas = computed(() => bobinas.value.length);
const totalWeight = computed(() =>
  bobinas.value.reduce((sum, bobina) => sum + bobina.weight, 0)
);
const availableBobinas = computed(() =>
  bobinas.value.filter(bobina => bobina.extracted === 0).length
);

// Métodos
const getAllBobinas = async () => {
  try {
    const response = await api.get('convertidora/rawMaterialsCoilsRegisters');
    if (response.status === 200 || response.status === 201) {
      bobinas.value = response.data;
    }
  } catch (error) {
    console.error('Error al cargar bobinas:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al cargar los datos de materia prima'
    );
  }
};

const viewContainerDetails = (container) => {
  console.log(container);
  selectedContainer.value = container;
  showDetailsModal.value = true;
};

const closeDetailsModal = () => {
  showDetailsModal.value = false;
  selectedContainer.value = null;
};

const modalConfirm = ref(false);
const actionModal = ref('');
const textModal = ref('');
const idCoil = ref(null);
const idContainer = ref(null);

// Confirmar extracción  de bobina
const confirmExtracCoil = (item) => {
  idCoil.value = item.id;
  actionModal.value = 'extract';
  textModal.value = `¿Está seguro que desea extraer la bobina ${item.code}?`;
  modalConfirm.value = true;
};

// Confirmar devolución de bobina
const confirmReturnCoil = (item) => {
  idCoil.value = item.id;
  actionModal.value = 'return';
  textModal.value = `¿Está seguro que desea devolver la bobina ${item.code}?`;
  modalConfirm.value = true;
};

const confirmReceiveContainer = () => {
  actionModal.value = 'received';
  textModal.value = `¿Está seguro que desea marcar el contenedor como recibido?`;
  modalConfirm.value = true;
};

/**
 * Extraer bobina
 * @param {Number} id - La bobina a extraer
 */
const saveExtractCoil = async () => {
  try {
    const response = await api.post(`convertidora/extractedCoil`, {
      coil_id: parseInt(idCoil.value)
    });
    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        'success',
        'mdi-check-circle',
        response.data.message
      );
      getAllBobinas();
      closeModalConfirm();
      showDetailsModal.value = false;
    }
  } catch (error) {
    console.error('Error al extraer bobina:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al extraer la bobina'
    );
  }
};

/*
 * Devolver bobina
 * @param {Number} id - La bobina a devolver
 */
const saveReturnCoil = async () => {
  try {
    const response = await api.post(`convertidora/returnCoilMaterial`, {
      coil_id: parseInt(idCoil.value)
    });
    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        'success',
        'mdi-check-circle',
        response.data.message
      );
      getAllBobinas();
      closeModalConfirm();
      showDetailsModal.value = false;
    }
  } catch (error) {
    console.error('Error al devolver bobina:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al devolver la bobina'
    );
  }
};

const saveRecivedContainer = async () => {
  try {
    const response = await api.put(`convertidora/updatedExtracted/${selectedContainer.value.id_register}`, {});
    if (response.status === 200 || response.status === 201) {
      notification.setActiveNotification(
        'success',
        'mdi-check-circle',
        response.data.message
      );
      getAllBobinas();
      closeModalConfirm();
      showDetailsModal.value = false;
    }
  } catch (error) {
    console.error('Error al marcar contenedor como recibido:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al marcar el contenedor como recibido'
    );
  }
};

// Cerrar modal de confirmación
const closeModalConfirm = () => {
  idCoil.value = null;
  actionModal.value = '';
  textModal.value = '';
  modalConfirm.value = false;
};

const toggleReceived = async (container) => {
  try {
    const newStatus = container.received === 1 ? 0 : 1;

    // Actualizar todas las bobinas del contenedor
    const updatePromises = container.bobinas.map(bobina =>
      api.put(`convertidora/rawMaterialsCoils/${bobina.id}`, {
        received: newStatus
      })
    );

    await Promise.all(updatePromises);

    // Actualizar estado local
    container.bobinas.forEach(bobina => {
      const index = bobinas.value.findIndex(b => b.id === bobina.id);
      if (index !== -1) {
        bobinas.value[index].received = newStatus;
      }
    });

    notification.setActiveNotification(
      'success',
      'mdi-check-circle',
      `Contenedor ${newStatus === 1 ? 'marcado como recibido' : 'marcado como no recibido'}`
    );
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al actualizar el estado del contenedor'
    );
  }
};

const updateBobina = async (bobinaData) => {
  try {
    const response = await api.put(`convertidora/rawMaterialsCoils/${bobinaData.id}`, bobinaData);

    if (response.status === 200) {
      // Actualizar estado local
      const index = bobinas.value.findIndex(b => b.id === bobinaData.id);
      if (index !== -1) {
        bobinas.value[index] = { ...bobinas.value[index], ...bobinaData };
      }

      notification.setActiveNotification(
        'success',
        'mdi-check-circle',
        'Bobina actualizada correctamente'
      );
    }
  } catch (error) {
    console.error('Error al actualizar bobina:', error);
    notification.setActiveNotification(
      'error',
      'mdi-alert',
      'Error al actualizar la bobina'
    );
  }
};

// Lifecycle
onMounted(() => {
  API_URL.value = process.env.API_URL;
  getAllBobinas();
});
</script>

<style lang="scss" scoped>
$card-border-radius: 12px;
$transition-speed: 0.3s;

.header-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .search-input {
    .q-field__control {
      height: 46px;
    }
  }
}

.stats-card {
  border-radius: $card-border-radius;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform $transition-speed;

  &:hover {
    transform: translateY(-2px);
  }
}

.containers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.empty-state {
  margin-top: 40px;
}

@media (max-width: 768px) {
  .containers-grid {
    grid-template-columns: 1fr;
  }
}
</style>
