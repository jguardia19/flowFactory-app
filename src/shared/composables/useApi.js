import { ref } from "vue";
import { api } from "src/core/http/apiClient";
import {
  notifySuccess,
  notifyError,
  getErrorMessage,
  isOk,
} from "src/core/http/apiRequest";

/**
 * Composable HTTP para componentes (setup).
 */
export function useApi() {
  const loading = ref(false);
  const error = ref(null);

  const request = async (method, url, data = null, options = {}) => {
    loading.value = true;
    error.value = null;

    try {
      const response =
        method === "get"
          ? await api.get(url, options.axiosConfig)
          : method === "delete"
          ? await api.delete(url, options.axiosConfig)
          : await api[method](url, data, options.axiosConfig);

      if (!isOk(response) && options.requireOk !== false) {
        throw new Error(`Estatus: ${response.status}`);
      }

      if (options.successMessage) {
        notifySuccess(
          typeof options.successMessage === "string"
            ? options.successMessage
            : response.data?.message || "Operación exitosa"
        );
      }

      return options.raw ? response : response.data;
    } catch (e) {
      error.value = getErrorMessage(e);

      if (options.showError !== false) {
        notifyError(error.value);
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
    patch: (url, data, options) => request("patch", url, data, options),
    delete: (url, options) => request("delete", url, null, options),
  };
}
