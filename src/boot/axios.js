import { boot } from "quasar/wrappers";
import { api, axios } from "src/core/http/apiClient";

export default boot(({ app }) => {
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});

export { api, axios };
