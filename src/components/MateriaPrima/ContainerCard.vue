<template>
  <q-card class="container-card" :class="{ 'received': container.received === 1 }">
    <q-card-section class="card-header">
      <div class="row items-center justify-between">
        <div class="col">
          <div class="container-title">
            <q-icon name="mdi-package-variant-closed" size="24px" class="q-mr-sm" />
            {{ container.num_container }}
          </div>
          <div class="container-date">
            {{ formatDate(container.created_at) }}
          </div>
        </div>
        <div class="col-auto">
          <q-chip :color="container.received === 1 ? 'positive' : 'warning'" text-color="white"
            :icon="container.received === 1 ? 'mdi-check-circle' : 'mdi-clock'">
            {{ container.received === 1 ? 'Recibido' : 'Pendiente' }}
          </q-chip>
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section class="card-content">
      <div class="stats-row">
        <div class="stat-item">
          <q-icon name="mdi-movie-roll" color="secondary" />
          <span class="stat-value">{{ container.total_bobinas }}</span>
          <span class="stat-label">Bobinas</span>
        </div>
        <div class="stat-item">
          <q-icon name="mdi-weight-kilogram" color="primary" />
          <span class="stat-value">{{ container.total_weight.toLocaleString() }}</span>
          <span class="stat-label">Kg</span>
        </div>
        <div class="stat-item">
          <q-icon name="mdi-check-circle" color="positive" />
          <span class="stat-value">{{ availableBobinas }}</span>
          <span class="stat-label">Disponibles</span>
        </div>
      </div>
    </q-card-section>

    <q-card-actions>
      <q-btn flat color="primary" icon="mdi-eye" label="Ver Detalles" @click="$emit('viewDetails', container)" />
      <q-btn flat color="positive" icon="mdi-tray-arrow-down" label="Descargar Auditoria" :loading="downloadingAudit"
        @click="downloadAudit()" />
      <!-- <q-btn flat :color="container.received === 1 ? 'warning' : 'positive'"
        :icon="container.received === 1 ? 'mdi-undo' : 'mdi-check'" @click="$emit('toggleReceived', container)" /> -->
    </q-card-actions>
  </q-card>
</template>

<script setup>
import { computed, ref } from 'vue';
import { api } from 'src/boot/axios';

const props = defineProps({
  container: Object
});

defineEmits(['viewDetails', 'toggleReceived']);

const availableBobinas = computed(() =>
  props.container.bobinas.filter(bobina => bobina.extracted === 0).length
);

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('es-ES');
};

const downloadingAudit = ref(false);

const downloadAudit = async () => {
  try {
    downloadingAudit.value = true;
    const response = await api.get("convertidora/reports/coilAudit/" + props.container.id_register, {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const date = new Date().toISOString().slice(0, 10);
    link.setAttribute("download", `Auditoria-Bobina-${date}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Error al descargar auditoría:", e);
  }
  finally {
    downloadingAudit.value = false;
  }
};
</script>

<style scoped>
.container-card {
  border-radius: 12px;
  transition: transform 0.3s;
}

.container-card:hover {
  transform: translateY(-2px);
}

.container-title {
  font-weight: 600;
  display: flex;
  align-items: center;
}

.stats-row {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-weight: 600;
}

.stat-label {
  font-size: 12px;
  color: grey;
}
</style>
