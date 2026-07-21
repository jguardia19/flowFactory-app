<template>
  <q-card class="proveedor-card">
    <q-card-section>
      <div class="row items-center no-wrap">
        <div class="col">
          <div class="text-h6">{{ proveedor.name_provider }}</div>
          <div class="text-subtitle2">{{ proveedor.name_service }}</div>
        </div>
        <div class="col-auto">
          <q-chip
            :color="proveedor.status ? 'green-7' : 'red-7'"
            text-color="white"
            :icon="proveedor.status ? 'mdi-check-circle' : 'mdi-close-circle'"
            size="sm"
          >
            {{ proveedor.status ? "Activo" : "Inactivo" }}
          </q-chip>
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <div class="row q-col-gutter-sm">
        <div class="col-12">
          <div class="row items-center">
            <q-icon
              name="mdi-email"
              color="primary"
              size="20px"
              class="q-mr-sm"
            />
            <span>{{ proveedor.email || "No disponible" }}</span>
          </div>
        </div>
        <div class="col-12">
          <div class="row items-center">
            <q-icon
              name="mdi-phone"
              color="primary"
              size="20px"
              class="q-mr-sm"
            />
            <span>{{ proveedor.phone || "No disponible" }}</span>
          </div>
        </div>
        <div class="col-12">
          <div class="row items-center">
            <q-icon
              name="mdi-file-document"
              color="primary"
              size="20px"
              class="q-mr-sm"
            />
            <span>RFC: {{ proveedor.rfc || "No disponible" }}</span>
          </div>
        </div>
        <div class="col-12">
          <div class="row items-center">
            <q-icon
              name="mdi-map-marker"
              color="primary"
              size="20px"
              class="q-mr-sm"
            />
            <span>{{ formatAddress() }}</span>
          </div>
        </div>
        <div class="col-12">
          <div class="row items-center">
            <q-icon
              name="mdi-truck-delivery"
              color="primary"
              size="20px"
              class="q-mr-sm"
            />
            <span>Tipo de descarga: {{ getDischargeTypeName() }}</span>
          </div>
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="right">
      <q-btn
        flat
        color="secondary"
        icon="mdi-eye"
        label="Ver"
        @click="viewDetail()"
      />
      <q-btn
        flat
        color="warning"
        icon="mdi-pencil"
        label="Editar"
        @click="$emit('edit', proveedor)"
      />
    </q-card-actions>
  </q-card>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  proveedor: {
    type: Object,
    required: true,
  },
  dischargeTypes: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["edit"]);

const viewDetail = () => {
  router.push({
    name: "admin-proveedor-detalle",
    params: { id: props.proveedor.id },
  });
};

// Función para formatear la dirección
const formatAddress = () => {
  const p = props.proveedor;
  const parts = [];

  if (p.direction) parts.push(p.direction);
  if (p.colonia) parts.push(p.colonia);
  if (p.city) parts.push(p.city);
  if (p.state) parts.push(p.state);
  if (p.postal_code) parts.push(`CP ${p.postal_code}`);

  return parts.length > 0 ? parts.join(", ") : "Dirección no disponible";
};

// Función para obtener el nombre del tipo de descarga
const getDischargeTypeName = () => {
  if (!props.proveedor.type_discharge_id) return "No especificado";
  if (!props.dischargeTypes || props.dischargeTypes.length === 0)
    return "Cargando...";

  const type = props.dischargeTypes.find(
    (t) => t.id === props.proveedor.type_discharge_id
  );
  return type ? type.name : "Tipo desconocido";
};
</script>

<style lang="scss">
.proveedor-card {
  height: 100%;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
}
</style>
