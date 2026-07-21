import { defineStore } from "pinia";

export const useDarkModeStore = defineStore("darkMode", {
  state: () => ({
    isDarkMode: localStorage.getItem("darkMode") === "true" || false,
  }),

  actions: {
    setDarkMode(value) {
      this.isDarkMode = value;
      localStorage.setItem("darkMode", value);
    },
  },
});
