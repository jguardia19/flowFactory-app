<template>
  <notification-app></notification-app>
  <router-view />
</template>

<script setup>
import notificationApp from "src/shared/ui/notificationApp.vue";
defineOptions({
  name: "App",
});
</script>
