<template>
  <q-page padding class="bg-grey-2">
    <modal-client
      :modal="modal_client"
      :title="titleModal"
      :action="accion"
      :datos="modelClient"
      @save="saveClient"
      @updated="updatedClient"
      @close="closeModal"
    ></modal-client>

    <div class="row q-col-gutter-md">
      <!-- Header con título, búsqueda y botón de creación -->
      <div class="col-12">
        <q-card class="header-card">
          <q-card-section class="q-pa-md">
            <div class="row items-center justify-between">
              <div class="col-12 col-md-4">
                <div class="text-h5 text-weight-bold text-primary">
                  <q-icon
                    name="mdi-account-group"
                    size="32px"
                    class="q-mr-sm"
                  />
                  Directorio de Clientes
                  <q-chip color="secondary" text-color="white" class="q-ml-sm">
                    {{ clients.length }}
                  </q-chip>
                </div>
              </div>
              <div class="col-12 col-md-8">
                <div class="row items-center">
                  <div class="col-12 col-md-6 q-pr-md">
                    <q-input
                      label="Buscar cliente"
                      outlined
                      v-model="searchQuery"
                      class="search-input"
                    >
                      <template v-slot:prepend>
                        <q-icon name="mdi-magnify" />
                      </template>
                      <template v-slot:append>
                        <q-icon
                          v-if="searchQuery !== ''"
                          name="close"
                          @click="searchQuery = ''"
                          class="cursor-pointer"
                        />
                      </template>
                    </q-input>
                  </div>
                  <div class="col-12 col-md-6 text-right q-mt-sm q-mt-md-none">
                    <q-btn
                      label="Crear cliente"
                      color="secondary"
                      icon-right="mdi-account-plus"
                      class="create-btn"
                      @click="addClient()"
                    ></q-btn>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Sección de clientes -->
      <div class="col-12">
        <q-card class="clients-container-card">
          <q-card-section>
            <div v-if="filteredClients.length === 0" class="empty-state">
              <q-icon name="mdi-account-search" size="64px" color="grey-5" />
              <div class="text-subtitle1 text-grey-7 q-mt-md">
                No se encontraron clientes
              </div>
              <div class="text-caption text-grey-6">
                Intenta con otra búsqueda o crea un nuevo cliente
              </div>
            </div>

            <div v-else class="container-card-users">
              <div
                class="card-user"
                v-for="(item, index) of filteredClients"
                :key="index"
                @click="verCliente(item.id)"
              >
                <div class="content">
                  <div class="avatar">
                    <q-avatar color="secondary" text-color="white" size="50px">
                      {{ item.nameClient[0]?.toUpperCase() }}
                    </q-avatar>
                  </div>
                  <div class="detail">
                    <p class="client-name">
                      <q-icon name="mdi-account-outline" size="20px" />
                      {{ item.nameClient }}
                    </p>
                    <p>
                      <q-icon name="mdi-phone-outline" size="20px"> </q-icon>
                      {{ item.phone || "Sin teléfono" }}
                    </p>
                    <p>
                      <q-icon name="mdi-email-outline" size="20px"></q-icon>
                      {{ item.email || "Sin correo" }}
                    </p>
                    <div class="actions">
                      <q-btn
                        flat
                        round
                        color="primary"
                        icon="mdi-eye"
                        @click.stop="verCliente(item.id)"
                      >
                        <q-tooltip>Ver detalles</q-tooltip>
                      </q-btn>
                      <q-btn
                        flat
                        round
                        color="warning"
                        icon="mdi-pencil"
                        @click.stop="editedItem(item)"
                      >
                        <q-tooltip>Editar cliente</q-tooltip>
                      </q-btn>
                    </div>
                  </div>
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
import { api } from "src/boot/axios";
import { useRouter } from "vue-router";
import { ref, reactive, onMounted, computed } from "vue";

//import store
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
const notification = useNotificationAppStore();

//import components
import modalClient from "src/components/Clients/modalClient.vue";

const router = useRouter();

onMounted(() => {
  getAllClients();
});

let clients = ref([]);
const searchQuery = ref("");

// Filtrar clientes basado en la búsqueda
const filteredClients = computed(() => {
  if (!searchQuery.value) return clients.value;

  const query = searchQuery.value.toLowerCase();
  return clients.value.filter(
    (client) =>
      client.nameClient?.toLowerCase().includes(query) ||
      client.email?.toLowerCase().includes(query) ||
      client.phone?.toLowerCase().includes(query)
  );
});

const getAllClients = async () => {
  try {
    const response = await api.get(`convertidora/clients`);
    if (response.status == 200 || response.status == 201) {
      clients.value = response.data;
    }
  } catch (e) {
    console.log(e);
    notification.setActiveNotification(
      "error",
      "mdi-alert",
      "Error al cargar los clientes"
    );
  }
};
const accion = ref("");
const titleModal = computed(() => {
  return accion.value === "add" ? "Crear Cliente" : "Editar Cliente";
});
const modal_client = ref(false);
let modelClient = reactive({
  nameClient: "",
  email: "",
  phone: "",
  status: 1,
  rfc: "",
});

const addClient = () => {
  accion.value = "add";
  modal_client.value = true;
};
const saveClient = async () => {
  try {
    const response = await api.post(`convertidora/clients`, modelClient);
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      getAllClients();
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
};

const idEdit = ref(null);
const editedItem = (item) => {
  modelClient = Object.assign({}, item);
  idEdit.value = item.id;
  accion.value = "edit";
  modal_client.value = true;
};

const updatedClient = async () => {
  try {
    const response = await api.put(
      `convertidora/clients/${idEdit.value}`,
      modelClient
    );
    if (response.status == 200 || response.status == 201) {
      notification.setActiveNotification(
        "success",
        "mdi-check-circle",
        response.data.message
      );
      idEdit.value = null;
      getAllClients();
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
};
const closeModal = () => {
  modelClient.nameClient = "";
  modelClient.email = "";
  modelClient.phone = "";
  modelClient.rfc = "";
  modelClient.bussinesName = "";
  accion.value = "";
  modal_client.value = false;
};

const verCliente = (id) => {
  router.push({ path: `/admin/cliente/${id}` });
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

// Contenedor de clientes
.clients-container-card {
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

.container-card-users {
  width: 100%;
  height: auto;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  padding: 10px;

  .card-user {
    width: 300px;
    height: 120px;
    background-color: #fff;
    border-radius: $card-border-radius;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
    padding: 16px;
    box-sizing: border-box;
    cursor: pointer;
    transition: all $transition-speed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    position: relative;
    overflow: hidden;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 4px;
      height: 100%;
      background: linear-gradient(to bottom, $primary, $secondary);
      opacity: 0;
      transition: opacity $transition-speed;
    }

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);

      &::before {
        opacity: 1;
      }

      .content {
        .q-avatar {
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .detail {
          .client-name {
            color: $secondary;
            font-weight: 600;
          }
        }
      }
    }

    @media (max-width: 500px) {
      width: 100%;
    }

    .content {
      width: 100%;
      height: auto;
      display: flex;
      justify-content: space-between;

      .avatar {
        width: 20%;
        height: 100%;
        display: grid;
        place-items: center;

        .q-avatar {
          transition: all $transition-speed;
        }

        @media (max-width: 500px) {
          width: 20%;
        }
      }

      .detail {
        width: 80%;
        height: 100%;
        padding: 5px;

        @media (max-width: 500px) {
          width: 80%;
        }

        p {
          color: $grey-8;
          margin: 0 0 8px 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-size: 14px;
          display: flex;
          align-items: center;

          .q-icon {
            color: $secondary;
            margin-right: 8px;
          }
        }

        .client-name {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 12px;
          color: $primary;
        }

        .actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 8px;
          opacity: 0;
          transition: opacity $transition-speed;
        }
      }
    }

    &:hover .actions {
      opacity: 1;
    }
  }
}

// Responsive
@media (max-width: 768px) {
  .container-card-users {
    justify-content: center;
  }
}
</style>
