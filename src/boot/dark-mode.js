import { boot } from "quasar/wrappers";
import { useDarkModeStore } from "src/shared/stores/dark-mode-store";

export default boot(({ $q }) => {
  const darkModeStore = useDarkModeStore();
  $q.dark.set(darkModeStore.isDarkMode);
});
