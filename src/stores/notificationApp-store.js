import { defineStore } from "pinia";

export const useNotificationAppStore = defineStore("notification", {
  state: () => ({
    active: false,
    icon: "",
    status: "",
    textNotification: "",
    notifications: [],
  }),

  persist: true,

  actions: {
    setActiveNotification(status, icon, text) {
      this.status = status;
      this.icon = icon;
      this.textNotification = text;
      this.active = true;

      setTimeout(() => {
        this.setDesactiveNotification();
      }, 4000);
    },

    setActiveNotificationWebsocket(mensaje) {
      this.setActiveNotification(
        "success",
        "mdi-check-circle",
        mensaje.message
      );

      this.addToHistory({
        type: mensaje.type,
        text: mensaje.message,
        date: new Date().toISOString(),
        read: false,
      });
    },

    setDesactiveNotification() {
      this.status = "";
      this.icon = "";
      this.textNotification = "";
      this.active = false;
    },

    addToHistory(notification) {
      this.notifications.unshift(notification); // agrega al inicio
      // Limita el historial a 100 notificaciones
      if (this.notifications.length > 40) this.notifications.pop();
    },

    readNotification(index) {
      this.notifications[index].read = true;
    },

    clearHistory() {
      this.notifications = [];
    },
  },

  getters: {},
});
