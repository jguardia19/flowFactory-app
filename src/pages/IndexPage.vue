<template>
  <q-page class="flex flex-center">
    <img alt="Flow Factory Logo" src="../../public/logo_flowfactory_white.svg" style="width: 310px; height: 280px"
      v-if="isDark" />
    <img alt="Flow Factory Logo" src="../../public/logo_flowfactory.svg" style="width: 310px; height: 280px" v-else />
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useDarkModeStore } from "src/shared/stores/dark-mode-store";

const darkModeStore = useDarkModeStore();

// Referencia al estado del modo oscuro
const isDark = computed(() => darkModeStore.isDarkMode);
defineOptions({
  name: "IndexPage",
});
</script>
