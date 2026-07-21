<template>
  <q-page padding>
    <div class="row q-mb-md">
      <div class="col-12">
        <div class="breadcrumb q-mb-md">
          <router-link to="/Admin/proveedores" class="text-primary">
            <q-icon name="mdi-account-group" color="primary" size="23px" class="q-mr-sm" />
            PROVEEDORES
          </router-link>
          <span class="q-mx-xs">/</span>
          <span>{{ proveedor.name_provider || "DETALLES" }}</span>
        </div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <!-- Tarjeta de información del proveedor -->
      <div class="col-12 col-md-3">
        <q-card class="proveedor-detail-card">
          <q-card-section class="bg-primary text-white">
            <div class="row items-center">
              <div class="col-auto">
                <q-avatar color="white" text-color="primary" size="56px">
                  <span class="text-h5">{{
                    getInitials(proveedor.name_provider)
                    }}</span>
                </q-avatar>
              </div>
              <div class="col q-ml-md">
                <div class="text-h6">{{ proveedor.name_provider }}</div>
                <q-chip :color="proveedor.status ? 'green-4' : 'red-4'" text-color="white"
                  :icon="proveedor.status ? 'mdi-check-circle' : 'mdi-close-circle'" size="sm" class="q-mt-xs">
                  {{ proveedor.status ? "Activo" : "Inactivo" }}
                </q-chip>
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-email" color="primary" size="20px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Email:</div>
                    <div>{{ proveedor.email || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-phone" color="primary" size="20px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Teléfono:</div>
                    <div>{{ proveedor.phone || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-file-document" color="primary" size="20px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">RFC:</div>
                    <div>{{ proveedor.rfc || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-briefcase" color="primary" size="20px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Tipo de servicio:</div>
                    <div>{{ proveedor.name_service || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-truck-delivery" color="primary" size="20px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Tipo de gasto:</div>
                    <div>{{ getDischargeTypeName(proveedor.type_discharge_id) }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <q-separator class="q-my-md" />
                <div class="text-subtitle1 text-weight-medium text-grey-8 q-mb-sm">
                  <q-icon name="mdi-map-marker" color="primary" size="20px" class="q-mr-xs" />
                  Dirección
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-map" color="secondary" size="18px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Estado:</div>
                    <div>{{ proveedor.state || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-city" color="secondary" size="18px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Ciudad:</div>
                    <div>{{ proveedor.city || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-home-city" color="secondary" size="18px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Colonia:</div>
                    <div>{{ proveedor.colonia || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-road" color="secondary" size="18px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">Dirección:</div>
                    <div>{{ proveedor.direction || "No especificado" }}</div>
                  </div>
                </div>
              </div>

              <div class="col-12">
                <div class="info-item">
                  <q-icon name="mdi-mailbox" color="secondary" size="18px" />
                  <div class="info-content">
                    <div class="text-subtitle2 text-grey-8">CP:</div>
                    <div>{{ proveedor.postal_code || "No especificado" }}</div>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Historial de pagos -->
      <div class="col-12 col-md-9">
        <q-card>
          <q-card-section>
            <div class="text-h6">Historial de Pagos</div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <q-table :rows="pagos" :columns="columns" row-key="id" :rows-per-page-options="[10, 20, 50]"
              :loading="loading" flat bordered>
              <template v-slot:top>
                <div class="row full-width q-mb-md">
                  <div class="col-12 col-md-4">
                    <q-input v-model="buscar" outlined dense placeholder="Buscar" clearable>
                      <template v-slot:prepend>
                        <q-icon name="search" />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-8 text-right">
                    <q-btn color="primary" icon-right="add_circle_outline" label="Registrar Pago"
                      @click="registrarPago" />
                  </div>
                </div>
              </template>

              <template v-slot:no-data>
                <div class="full-width row flex-center q-pa-md">
                  <div class="text-center">
                    <q-icon name="mdi-alert-circle-outline" color="grey-7" size="48px" />
                    <p class="text-h6 text-grey-7">No hay pagos registrados</p>
                  </div>
                </div>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "src/boot/axios";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

const notification = useNotificationAppStore();
const route = useRoute();
const router = useRouter();

const proveedor = ref({});
const pagos = ref([]);
const loading = ref(true);
const buscar = ref("");
const tiposDescarga = ref([]);

// Columnas para la tabla de pagos
const columns = [
  {
    name: "fecha",
    align: "left",
    label: "Fecha",
    field: "fecha",
    sortable: true,
  },
  {
    name: "referencia",
    align: "left",
    label: "Referencia",
    field: "referencia",
    sortable: true,
  },
  {
    name: "metodo",
    align: "left",
    label: "Método",
    field: "metodo",
    sortable: true,
  },
  {
    name: "banco",
    align: "left",
    label: "Banco",
    field: "banco",
    sortable: true,
  },
  {
    name: "monto",
    align: "right",
    label: "Monto",
    field: "monto",
    sortable: true,
    format: (val) => `$${parseFloat(val).toFixed(2)}`,
  },
];

// Obtener datos del proveedor
const getProveedorDetails = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    const response = await api.get(`convertidora/providers/${id}`);
    if (response.status === 200) {
      proveedor.value = response.data;
    }
  } catch (error) {
    console.error("Error al obtener detalles del proveedor:", error);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los datos del proveedor"
    );
  } finally {
    loading.value = false;
  }
};

// Obtener historial de pagos
const getHistorialPagos = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    // Ajusta esta URL según tu API
    const response = await api.get(`convertidora/providers/${id}/payments`);
    if (response.status === 200) {
      pagos.value = response.data;
    }
  } catch (error) {
    console.error("Error al obtener historial de pagos:", error);
  } finally {
    loading.value = false;
  }
};

// Obtener tipos de descarga
const getDischargeTypes = async () => {
  try {
    const response = await api.get("convertidora/typeDischargeActives");
    if (response.status === 200) {
      tiposDescarga.value = response.data;
    }
  } catch (error) {
    console.error("Error al cargar tipos de descarga:", error);
  }
};

// Función para obtener el nombre del tipo de descarga
const getDischargeTypeName = (id) => {
  if (!id) return "No especificado";
  const type = tiposDescarga.value.find((t) => t.id === id);
  return type ? type.name : "Tipo desconocido";
};

// Obtener iniciales para el avatar
const getInitials = (name) => {
  if (!name) return "P";
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");
};

// Editar proveedor
const editarProveedor = () => {
  // Implementar lógica para editar proveedor
  // Por ejemplo, redirigir a una página de edición o abrir un modal
  router.push(`/proveedores/editar/${route.params.id}`);
};

// Registrar nuevo pago
const registrarPago = () => {
  // Implementar lógica para registrar un nuevo pago
  // Por ejemplo, abrir un modal de registro de pago
};

// Cargar datos al montar el componente
onMounted(async () => {
  try {
    await Promise.all([
      getProveedorDetails(),
      // getHistorialPagos(),
      // getDischargeTypes(),
    ]);
  } catch (error) {
    console.error("Error al cargar datos:", error);
  }
});
</script>

<style lang="scss" scoped>
.breadcrumb {
  font-size: 0.9rem;

  a {
    text-decoration: none;
    font-weight: 500;
  }
}

.proveedor-detail-card {
  position: sticky;
  top: 20px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  .info-content {
    flex: 1;
    min-width: 0;
    display: flex;
    justify-content: space-between;

    .text-subtitle2 {
      margin-bottom: 2px;
      font-weight: 500;
      font-size: 0.75rem;
    }

    >div:last-child {
      font-weight: 400;
      word-wrap: break-word;
    }
  }
}

.text-subtitle1 {
  margin-bottom: 0.2rem;
  font-weight: 500;
}
</style>
