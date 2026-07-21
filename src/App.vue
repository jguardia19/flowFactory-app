<template>
  <notification-app></notification-app>
  <router-view />
</template>

<script setup>
import notificationApp from "./components/elements/notificationApp.vue";
defineOptions({
  name: "App",
});
</script>
