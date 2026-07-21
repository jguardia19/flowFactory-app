<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="despacho-header">
      <q-toolbar>
        <q-toolbar-title class="flex items-center">
          <!-- <img
            src="../assets/logo.png"
            alt="Logo"
            style="height: 40px; margin-right: 10px"
          /> -->
          <span class="text-weight-bold">Convertidora Continental</span>
          <q-badge color="secondary" class="q-ml-sm app-badge"
            >Despacho</q-badge
          >
        </q-toolbar-title>

        <div class="user-info">
          <span class="welcome-text">{{ $t("welcome") }}</span>
          <q-btn round flat>
            <q-avatar size="32px" color="secondary" text-color="white">
              <q-icon name="mdi-account" />
            </q-avatar>
            <q-menu>
              <q-list style="min-width: 150px">
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="mdi-account-circle" />
                  </q-item-section>
                  <q-item-section>Mi Perfil</q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-icon name="mdi-cog" />
                  </q-item-section>
                  <q-item-section>Configuración</q-item-section>
                </q-item>
                <q-separator />
                <q-item clickable v-close-popup @click="login.setLogout(router)">
                  <q-item-section avatar>
                    <q-icon name="mdi-logout" />
                  </q-item-section>
                  <q-item-section>Cerrar Sesión</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container class="despacho-container">
      <router-view />
    </q-page-container>

    <q-footer elevated class="despacho-footer">
      <q-toolbar>
        <q-toolbar-title class="text-caption text-center">
          © {{ new Date().getFullYear() }} Convertidora Continental - Sistema de
          Despacho v1.0
        </q-toolbar-title>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { api } from "src/boot/axios";
import { useLoginStore } from "src/core/auth/login-store";
import { wsManager } from "src/core/websocket/websocketManager";
import { isAuthenticated } from "src/core/auth/authSession";

const router = useRouter();
const login = useLoginStore();

onMounted(() => {
  getAllModulesUser();
  if (isAuthenticated()) {
    wsManager.connect();
  }
});

defineOptions({
  name: "DespachoLayout",
});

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
</script>

<style lang="scss">
.despacho-header {
  background: linear-gradient(
    135deg,
    var(--q-primary) 0%,
    darken(#1976d2, 10%) 100%
  );
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .q-toolbar {
    height: 64px;
    padding: 0 16px;
  }

  .q-toolbar-title {
    font-size: 1.2rem;
  }

  .app-badge {
    font-size: 0.8rem;
    padding: 4px 8px;
    border-radius: 4px;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 10px;

    .welcome-text {
      font-size: 0.9rem;
      display: none;

      @media (min-width: 600px) {
        display: inline;
      }
    }
  }
}

.despacho-container {
  background-color: #f5f7fa;
  min-height: calc(100vh - 110px);
  padding: 0;
}

.despacho-footer {
  height: 46px;
  background-color: #f0f0f0;
  color: #666;
  font-size: 12px;
}

// Optimizaciones para tablets
@media (min-width: 600px) and (max-width: 1024px) {
  .despacho-header {
    .q-toolbar {
      padding: 0 24px;
    }
  }

  .despacho-container {
    padding: 0;
  }
}

// Ajustes para modo oscuro
body.body--dark {
  .despacho-header {
    background: linear-gradient(135deg, #1d1d1d 0%, #2d2d2d 100%);
  }

  .despacho-container {
    background-color: #121212;
  }

  .despacho-footer {
    background-color: #1d1d1d;
    color: #aaa;
  }
}
</style>
