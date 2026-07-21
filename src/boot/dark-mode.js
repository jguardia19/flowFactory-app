import { boot } from "quasar/wrappers";
import { useDarkModeStore } from "src/stores/dark-mode-store";

export default boot(
  ({ app, store, router, ssrContext, urlPath, publicPath, redirect, $q }) => {
    // Inicializar el modo oscuro desde el localStorage
    const darkModeStore = useDarkModeStore();
    $q.dark.set(darkModeStore.isDarkMode);
  }
);
