<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-continental bg-production">
      <q-toolbar>
        <q-toolbar-title>
          Convertidora Continental
        </q-toolbar-title>
        <!-- Toggle de modo oscuro -->
        <div class="dark-mode-toggle q-mr-md">
          <q-btn flat round :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'" @click="toggleDarkMode">
            <q-tooltip>{{
              isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
            }}</q-tooltip>
          </q-btn>
        </div>
        <q-btn flat round icon="mdi-logout" @click="login.setLogout(router)">
          <q-tooltip class="bg-negative text-white">Cerrar Sesión</q-tooltip>
        </q-btn>

        <div class="container-user">
          <q-avatar class="bg-secondary" size="25px" v-if="login.user">
            {{ login?.user[0].toUpperCase() }}
          </q-avatar>
          <p class="name-user">{{ login.nameUser }} {{ login.lastName }}</p>
          <span class="rol-user">{{ login.rol }} </span>
        </div>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
defineOptions({
  name: "ProduccionLayout",
});
import { useQuasar } from "quasar";
import { onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useLoginStore } from "src/core/auth/login-store";
import { useDarkModeStore } from "src/shared/stores/dark-mode-store";
import { wsManager } from "src/core/websocket/websocketManager";
import { isAuthenticated } from "src/core/auth/authSession";

const router = useRouter();
const login = useLoginStore();
const darkModeStore = useDarkModeStore();
const $q = useQuasar();

// Referencia al estado del modo oscuro
const isDark = ref(darkModeStore.isDarkMode);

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

onMounted(() => {
  if (isAuthenticated()) {
    wsManager.connect();
  }
  // Aplicar el modo oscuro si está guardado en el store
  $q.dark.set(isDark.value);
});
</script>

<style lang="scss">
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

.bg-production {
  height: 60px;
}
</style>
