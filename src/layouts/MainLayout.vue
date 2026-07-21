<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-continental">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
        </q-toolbar-title>


        <q-btn dense round flat icon="mdi-bell" class="btn-notifications">
          <q-badge color="red" floating v-if="notification?.notifications.length > 0">
            {{ notification?.notifications.length }}
          </q-badge>

          <q-menu transition-show="flip-right" transition-hide="flip-left" anchor="bottom right" self="top right"
            :offset="[0, 8]" class="notifications-menu" max-width="400px" max-height="500px">
            <q-card class="notifications-card">
              <q-card-section class="bg-primary text-white">
                <div class="row items-center justify-between">
                  <div class="text-h6">
                    <q-icon name="mdi-bell" class="q-mr-sm" />
                    Notificaciones
                  </div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-section class="q-pa-none" style="max-height: 400px">
                <q-scroll-area style="height: 400px" v-if="notification?.notifications.length > 0">
                  <q-list>
                    <q-item v-for="(notification, index) in notification.notifications" :key="index" clickable
                      @click="notification.readNotification(index)" :class="{ 'bg-green-2': !notification.read }">
                      <q-item-section avatar>
                        <q-avatar :color="getNotificationColor(notification.type)" text-color="white" size="40px">
                          <q-icon :name="getNotificationIcon(notification.type)" />
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="text-weight-medium">
                          {{ notification.type }}
                        </q-item-label>
                        <q-item-label caption lines="2">
                          {{ notification.text }}
                        </q-item-label>
                        <q-item-label caption class="text-grey-6">
                          <q-icon name="mdi-clock-outline" size="12px" class="q-mr-xs" />
                          {{ formatTime(notification.date) }}
                        </q-item-label>
                      </q-item-section>

                      <q-item-section side v-if="!notification.read">
                        <q-icon name="mdi-circle" color="green-7" size="8px" />
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-scroll-area>

                <div v-else class="text-center q-pa-lg">
                  <q-icon name="mdi-bell-off" size="48px" color="grey-5" />
                  <div class="text-subtitle1 text-grey-7 q-mt-md">
                    No hay notificaciones
                  </div>
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions align="center" v-if="notification?.notifications.length > 0">
                <q-btn flat color="negative" label="Limpiar todas" @click="notification.clearHistory()" />
              </q-card-actions>
            </q-card>
          </q-menu>
        </q-btn>
        <!-- <div class="container-lenguague">
          <q-btn flat class="btn-lenguague" label="ESPAÑOL" @click="$i18n.locale = 'es-ES'" />
          <q-btn flat class="btn-lenguague" label="ENGLISH" @click="$i18n.locale = 'en-US'" />
          <q-btn flat class="btn-lenguague" label="中文" @click="$i18n.locale = 'zn-CN'" />
        </div> -->

        <!-- Toggle de modo oscuro -->
        <div class="dark-mode-toggle q-mr-md">
          <q-btn flat round :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'" @click="toggleDarkMode">
            <q-tooltip class="bg-secondary">{{
              isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }}</q-tooltip>
          </q-btn>
        </div>

        <div class="container-user">
          <q-avatar class="bg-secondary" size="25px" v-if="login.user">
            {{ login?.user[0].toUpperCase() }}
          </q-avatar>
          <p class="name-user">{{ login.nameUser }} {{ login.lastName }}</p>
          <span class="rol-user">{{ login.rol }} </span>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" :mini="miniState" :width="240" mini-width="80" show-if-above bordered
      :class="['text-white', isDark ? 'bg-drawer-dark' : 'bg-drawer']">
      <q-list>
        <q-item-label header class="text-center">
          <img src="../../public/icon-flowfactory_white.svg" alt="" width="100" />
        </q-item-label>

        <EssentialLink v-for="link of modules" :key="link.module_id" v-bind="link" :rol="login.rol" />

        <q-expansion-item icon="mdi-cog" label="Configuraciones" v-if="login.rol === 'Admin'">
          <q-list>
            <EssentialLink class="q-ml-md" v-bind="{
              name: 'Usuarios',
              icon: 'mdi-account-multiple',
              rute: '/configuraciones/usuarios',
            }" />

            <EssentialLink class="q-ml-md" v-bind="{
              name: 'Tipos de Usuarios',
              icon: 'mdi-account',
              rute: '/configuraciones/tipoUsuarios',
            }" />

            <EssentialLink class="q-ml-md" v-bind="{
              name: 'Modulos',
              icon: 'mdi-view-module',
              rute: '/configuraciones/modulos',
            }" />
          </q-list>
        </q-expansion-item>
        <q-item clickable @click="login.setLogout()">
          <q-item-section avatar>
            <q-icon name="mdi-logout" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Salir</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { onMounted, ref, watch, computed } from "vue";
import EssentialLink from "components/EssentialLink.vue";
import { useQuasar } from "quasar";
import { api } from "src/boot/axios";
import { useLoginStore } from "src/stores/login-store";
import { useDarkModeStore } from "src/stores/dark-mode-store";

const login = useLoginStore();
const darkModeStore = useDarkModeStore();
const $q = useQuasar();

// Referencia al estado del modo oscuro
const isDark = ref(darkModeStore.isDarkMode);

//import store
import { useNotificationAppStore } from "src/stores/notificationApp-store";
const notification = useNotificationAppStore();

// Inicializar el modo oscuro según la preferencia guardada
onMounted(() => {
  getAllModulesUser();

  // Aplicar el modo oscuro si está guardado en el store
  $q.dark.set(isDark.value);
});

// Función para cambiar entre modo claro y oscuro
const toggleDarkMode = () => {
  isDark.value = !isDark.value;
  darkModeStore.setDarkMode(isDark.value);
  $q.dark.set(isDark.value);
};

// Observar cambios en el modo oscuro para actualizar la UI
watch(
  () => darkModeStore.isDarkMode,
  (newValue) => {
    isDark.value = newValue;
    $q.dark.set(newValue);
  }
);

defineOptions({
  name: "MainLayout",
});

const linksList = [
  {
    title: "Inicio",
    icon: "mdi-home",
    link: "/admin",
  },
  {
    title: "Materia Prima",
    icon: "mdi-sack",
    link: "/admin/materiaPrima",
  },
  {
    title: "Bolsas/Cajas",
    icon: "mdi-package-variant",
    link: "/admin/bolsasEmpaques",
  },
  {
    title: "Productos",
    icon: "mdi-tag",
    link: "/admin/productos",
  },
  {
    title: "Producto Final",
    icon: "mdi-package-variant-closed",
    link: "/admin/productoFinal",
  },
  //view-parallel
  //file-tree
  //set-split
  {
    title: "Lineas de Producción",
    icon: "mdi-file-tree",
    link: "/admin/lineasProduccion",
  },
  {
    title: "Maquinarias",
    icon: "mdi-cogs",
    link: "/admin/maquinarias",
  },
  {
    title: "Control de Sálidas",
    icon: "mdi-human-dolly",
    link: "/admin/controlSalidas",
  },
  {
    title: "Cargar Productos",
    icon: "mdi-package-variant-closed-plus",
    link: "/admin/cargarProductos",
  },
  {
    title: "Carritos",
    icon: "mdi-dolly",
    link: "/admin/carritos",
  },
  {
    title: "Andenes",
    icon: "mdi-warehouse",
    link: "/admin/andenes",
  },
  {
    title: "Pedidos",
    icon: "mdi-clipboard-list",
    link: "/admin/pedidos",
  },
  {
    title: "Ventas",
    icon: "mdi-sale",
    link: "/admin/ventas",
  },
  {
    title: "Clientes",
    icon: "mdi-account-file-text",
    link: "/admin/clientes",
  },
  {
    title: "Proveedores",
    icon: "mdi-truck",
    link: "/admin/proveedores",
  },
  {
    title: "Marcas",
    icon: "mdi-marker-check",
    link: "/admin/marcas",
  },
  {
    title: "Colores",
    icon: "mdi-format-color-fill",
    link: "/admin/colores",
  },
  {
    title: "Caja Chica",
    icon: "mdi-cash-register",
    link: "/admin/cajaChica",
  },
  {
    title: "Pagos",
    icon: "mdi-cash-plus",
    link: "/admin/pagos",
  },
  {
    title: "Fletes",
    icon: "mdi-truck-delivery-outline",
    link: "/admin/fletes",
  },
  {
    title: "Camiones",
    icon: "mdi-truck",
    link: "/admin/camiones",
  },
  {
    title: "Servicio Transporte",
    icon: "mdi-truck-cargo-container",
    link: "/admin/servicioTransporte",
  },
  {
    title: "Reportes",
    icon: "mdi-chart-line",
    link: "/admin/reportes",
  },
  {
    title: "Vendedores",
    icon: "mdi-face-agent",
    link: "/admin/vendedores",
  },
];

const leftDrawerOpen = ref(false);
const miniState = ref(false);

function toggleLeftDrawer() {
  //leftDrawerOpen.value = !leftDrawerOpen.value;
  miniState.value = !miniState.value;
}

let modules = ref([]);
const getAllModulesUser = async () => {
  try {
    const response = await api.get(`rolModules/${login.id_type}`);
    if (response.status == 200 || response.status == 201) {
      modules.value = response.data.map((item) => {
        item.rute = `/${login.rol}${item.rute}`;
        return item;
      });
    }
  } catch (e) {
    console.log(e);
  }
};

// Funciones para manejar las notificaciones
const showNotifications = ref(false);

// const toggleNotifications = () => {
//   showNotifications.value = true
// };

// const markAsRead = (notification, index) => {
//   notifications.value[index].read = true;
//   // Aquí puedes agregar lógica para marcar como leída en el backend
// };

// const markAllAsRead = () => {
//   notifications.value.forEach(notification => {
//     notification.read = true;
//   });
//   // Aquí puedes agregar lógica para marcar todas como leídas en el backend
//};

// const clearAllNotifications = () => {
//   notifications.value = [];
//   showNotifications.value = false;
//   // Aquí puedes agregar lógica para limpiar notificaciones en el backend
// };

const getNotificationColor = (type) => {
  const colors = {
    Almacen: 'primary',
    Despacho: 'positive',
    Ventas: 'orange',
    Administracion: 'purple',
    Produccion: 'red'
  };
  return colors[type] || 'grey';
};

const getNotificationIcon = (type) => {
  const icons = {
    Almacen: 'mdi-warehouse',
    Despacho: 'mdi-human-dolly',
    Ventas: 'mdi-sale',
    Administracion: 'mdi-security',
    Produccion: 'mdi-factory'
  };
  return icons[type] || 'mdi-bell';
};

const formatTime = (timestamp) => {
  if (!timestamp) return 'Sin fecha';

  const now = new Date();
  const date = new Date(timestamp);
  const diff = now - date;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  const weeks = Math.floor(diff / (86400000 * 7));
  const months = Math.floor(diff / (86400000 * 30));

  if (seconds < 60) return 'Ahora';
  if (minutes < 60) return `Hace ${minutes}m`;
  if (hours < 24) return `Hace ${hours}h`;
  if (days < 7) return `Hace ${days}d`;
  if (weeks < 4) return `Hace ${weeks} semana${weeks > 1 ? 's' : ''}`;
  if (months < 12) return `Hace ${months} mes${months > 1 ? 'es' : ''}`;

  const years = Math.floor(months / 12);
  return `Hace ${years} año${years > 1 ? 's' : ''}`;
};



// Computed para contar notificaciones no leídas
// const unreadCount = computed(() => {
//   return notifications.value.filter(n => !n.read).length;
// });
</script>
<style lang="scss">
// .q-item {
//   width: 91%;
//   margin: auto;
//   border-radius: 9px;
//   /*background-color: #1679b8 !important;*/
//   &:hover {
//     background-color: rgb(92, 183, 183);
//   }
// }

.q-item.q-router-link--active,
.q-item--active {
  color: $yellow_horizon !important;
}

.container-user {
  width: 300px;
  display: flex;
  position: absolute;
  right: 89px;
  top: 9px;

  .name-user {
    margin: 0px;
    font-size: 18px;
    color: #fff;
    margin-left: 10px;
  }

  .rol-user {
    position: absolute;
    left: 35px;
    top: 20px;
    font-size: 13px;
    color: rgb(230, 232, 74);
    font-style: italic;
  }
}

.container-lenguague {
  width: 300px;
  position: absolute;
  right: 220px;
  display: flex;
  justify-content: space-between;

  .btn-lenguague {
    color: $yellow;
  }
}

.btn-notifications {
  position: absolute;
  left: 50px;

  .q-badge {
    font-size: 10px;
    min-width: 16px;
    height: 16px;
  }
}

.notifications-menu {
  .notifications-card {
    min-width: 350px;
    max-width: 400px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .q-item {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f5f5f5;
    }

    &:last-child {
      border-bottom: none;
    }

    &.bg-blue-1 {
      background-color: #e3f2fd;
    }
  }

  .q-item-label {
    line-height: 1.3;
  }
}

.dark-mode-toggle {
  .q-btn {
    color: white;
    font-size: 1.2rem;
    transition: transform 0.3s ease;

    &:hover {
      transform: rotate(30deg);
    }

  }
}

.bg-drawer {
  background: #0967AB;
  background: linear-gradient(90deg, rgba(9, 103, 171, 1) 0%, rgba(64, 154, 218, 1) 50%);
}

.bg-drawer-dark {
  background: #0D1B2A;
  background: linear-gradient(90deg, rgba(13, 27, 42, 1) 0%, rgba(27, 38, 59, 1) 50%);
}

.q-drawer {
  ::-webkit-scrollbar {
    display: none;
  }
}

// Estilos para el modo oscuro
body.body--dark {
  .q-page {
    background-color: #0D1B2A !important;
  }

  .q-card {
    background-color: #1e1e1e;
  }

  .q-item {
    color: #e0e0e0;
  }

  .q-field__native,
  .q-field__prefix,
  .q-field__suffix,
  .q-field__input {
    color: #e0e0e0;
  }

  .text-h5,
  .text-h6,
  .text-subtitle1,
  .text-subtitle2 {
    color: #e0e0e0;
  }

  .q-table {
    background-color: #1e1e1e;
    color: #e0e0e0;

    th {
      background-color: #2c2c2c;
      color: #e0e0e0;
    }

    td {
      border-color: rgba(255, 255, 255, 0.1);
    }
  }

  .q-separator {
    background-color: rgba(255, 255, 255, 0.1);
  }
}
</style>
