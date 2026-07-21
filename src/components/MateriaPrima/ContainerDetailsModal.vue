<template>
  <q-card style="width: 1200px; max-width: 95vw">
    <q-card-section class="bg-primary text-white">
      <div class="row items-center justify-between">
        <div class="text-h6">
          <q-icon name="mdi-package-variant-closed" class="q-mr-sm" />
          Contenedor: {{ container.num_container }}
        </div>
        <q-btn flat round icon="mdi-close" @click="$emit('close')" />
      </div>
    </q-card-section>

    <q-card-section class="q-pa-md">
      <div class="row q-gutter-md q-mb-md">
        <div class="col-12 col-md-3">
          <q-card class="stat-card">
            <q-card-section class="text-center">
              <q-icon name="mdi-roll" size="32px" color="secondary" />
              <div class="text-h6">{{ container.total_bobinas }}</div>
              <div class="text-caption">Total Bobinas</div>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-3">
          <q-card class="stat-card">
            <q-card-section class="text-center">
              <q-icon name="mdi-weight-kilogram" size="32px" color="primary" />
              <div class="text-h6">{{ container.total_weight.toLocaleString() }}</div>
              <div class="text-caption">Kg Total</div>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-3">
          <q-card class="stat-card">
            <q-card-section class="text-center">
              <q-icon name="mdi-check-circle" size="32px" color="positive" />
              <div class="text-h6">{{ availableBobinas }}</div>
              <div class="text-caption">Disponibles</div>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-3">
          <q-card class="stat-card">
            <q-card-section class="text-center">
              <q-icon name="mdi-minus-circle" size="32px" color="negative" />
              <div class="text-h6">{{ extractedBobinas }}</div>
              <div class="text-caption">Extraídas</div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <q-table :rows="container.bobinas" :columns="columns" row-key="id" :pagination="{ rowsPerPage: 10 }"
        class="bobinas-table">
        <template v-slot:body-cell-status="props">
          <q-td :props="props">
            <q-chip :color="props.row.extracted === 0 ? 'positive' : 'negative'" text-color="white" size="sm">
              {{ props.row.extracted === 0 ? 'Disponible' : 'Extraída' }}
            </q-chip>
          </q-td>
        </template>

        <template v-slot:body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round color="primary" icon="mdi-pencil" @click="editBobina(props.row)">
              <q-tooltip>Editar bobina</q-tooltip>
            </q-btn>
            <q-btn flat round :color="props.row.extracted === 0 ? 'negative' : 'positive'"
              :icon="props.row.extracted === 0 ? 'mdi-minus-circle' : 'mdi-plus-circle'"
              @click="toggleExtracted(props.row)">
              <q-tooltip>
                {{ props.row.extracted === 0 ? 'Marcar como extraída' : 'Marcar como disponible' }}
              </q-tooltip>
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed, toRefs } from 'vue';

const props = defineProps({
  container: {
    type: Object,
    required: true
  }
});

const { container } = toRefs(props);

const emit = defineEmits(['close', 'updateBobina']);

const availableBobinas = computed(() =>
  props.container.bobinas.filter(bobina => bobina.extracted === 0).length
);

const extractedBobinas = computed(() =>
  props.container.bobinas.filter(bobina => bobina.extracted === 1).length
);

const columns = [
  {
    name: 'code',
    align: 'left',
    label: 'Código',
    field: 'code',
    sortable: true
  },
  {
    name: 'weight',
    align: 'center',
    label: 'Peso (Kg)',
    field: 'weight',
    sortable: true
  },
  {
    name: 'wide',
    align: 'center',
    label: 'Ancho (cm)',
    field: 'wide',
    sortable: true
  },
  {
    name: 'caliber',
    align: 'center',
    label: 'Calibre',
    field: 'caliber',
    sortable: true
  },
  {
    name: 'layer',
    align: 'center',
    label: 'Capas',
    field: 'layer',
    sortable: true
  },
  {
    name: 'status',
    align: 'center',
    label: 'Estado',
    field: 'status'
  },
  {
    name: 'actions',
    align: 'center',
    label: 'Acciones',
    field: 'actions'
  }
];

const editBobina = (bobina) => {
  // Implementar edición de bobina
  console.log('Editar bobina:', bobina);
};

const toggleExtracted = (bobina) => {
  const updatedBobina = {
    ...bobina,
    extracted: bobina.extracted === 0 ? 1 : 0
  };
  emit('updateBobina', updatedBobina);
};
</script>

<style lang="scss" scoped>
.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.bobinas-table {
  border-radius: 8px;
  overflow: hidden;
}
</style>
