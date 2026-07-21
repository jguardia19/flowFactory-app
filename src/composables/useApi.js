import { ref } from "vue";
import { api } from "src/boot/axios";
import { useQuasar } from "quasar";

export function useApi() {
  const $q = useQuasar();
  const loading = ref(false);
  const error = ref(null);

  const request = async (method, url, data = null, options = {}) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await api[method](url, data, options);

      if (options.successMessage) {
        $q.notify({
          type: "positive",
          message: options.successMessage,
          position: "top-right",
        });
      }

      return response.data;
    } catch (e) {
      error.value = e.response?.data?.message || "Error en la petición";

      if (options.showError !== false) {
        $q.notify({
          type: "negative",
          message: error.value,
          position: "top-right",
        });
      }

      throw e;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    get: (url, options) => request("get", url, null, options),
    post: (url, data, options) => request("post", url, data, options),
    put: (url, data, options) => request("put", url, data, options),
    delete: (url, options) => request("delete", url, null, options),
  };
}
