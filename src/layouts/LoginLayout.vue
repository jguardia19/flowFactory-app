<template>
  <q-layout class="login-container">
    <!-- Botón de modo oscuro con posición fija -->
    <div class="dark-mode-toggle-fixed">
      <q-btn flat round :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'" :color="isDark ? 'white' : 'primary'"
        @click="toggleDarkMode">
        <q-tooltip class="bg-secondary">
          {{
            isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
          }}
        </q-tooltip>
      </q-btn>
    </div>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import { useQuasar } from "quasar";
import { useDarkModeStore } from "src/shared/stores/dark-mode-store";

const $q = useQuasar();
const darkModeStore = useDarkModeStore();

// Referencia al estado del modo oscuro
const isDark = ref(darkModeStore.isDarkMode);

// Inicializar el modo oscuro según la preferencia guardada
onMounted(() => {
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
</script>

<style lang="scss">
.login-container {
  background-color: #ffffff;
  min-height: 100vh;
  transition: background-color 0.3s ease;
}

.dark-mode-toggle-fixed {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;

  .q-btn {
    font-size: 1.2rem;
    transition: transform 0.3s ease;
    background-color: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);

    &:hover {
      transform: rotate(30deg);
    }
  }
}

// Estilos para el modo oscuro
body.body--dark {
  .login-container {
    background-color: #0d1b2a;
  }

  .dark-mode-toggle-fixed .q-btn {
    background-color: #0d1b2a;
  }
}
</style>
