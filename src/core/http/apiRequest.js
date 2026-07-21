/**
 * Helpers HTTP usables en stores y composables (sin useQuasar).
 */
import { api } from "src/core/http/apiClient";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

function getErrorMessage(error, fallback = "Error en la petición") {
  return error?.response?.data?.message || error?.message || fallback;
}

/**
 * @param {import('axios').AxiosResponse} response
 * @returns {boolean}
 */
export function isOk(response) {
  return response?.status === 200 || response?.status === 201;
}

/**
 * @returns {Promise<*>} response.data o null
 */
export async function apiGet(url, options = {}) {
  const { showError = false, silent = true } = options;
  try {
    const response = await api.get(url);
    if (!isOk(response)) {
      throw new Error(`Estatus: ${response.status}`);
    }
    return response.data;
  } catch (e) {
    if (showError || !silent) {
      notifyError(getErrorMessage(e));
    } else {
      console.error(`[apiGet] ${url}`, e);
    }
    if (options.rethrow) throw e;
    return null;
  }
}

export async function apiSend(method, url, data = null, options = {}) {
  const {
    showError = true,
    successMessage = null,
    rethrow = false,
  } = options;

  try {
    const response =
      method === "delete"
        ? await api.delete(url, options.axiosConfig)
        : await api[method](url, data, options.axiosConfig);

    if (!isOk(response)) {
      throw new Error(`Estatus: ${response.status}`);
    }

    if (successMessage) {
      notifySuccess(
        typeof successMessage === "string"
          ? successMessage
          : response.data?.message || "Operación exitosa"
      );
    }

    return response.data;
  } catch (e) {
    if (showError) {
      notifyError(getErrorMessage(e));
    } else {
      console.error(`[apiSend] ${method} ${url}`, e);
    }
    if (rethrow) throw e;
    return null;
  }
}

export function notifySuccess(message, icon = "mdi-check-circle") {
  try {
    useNotificationAppStore().setActiveNotification("success", icon, message);
  } catch (_) {
    /* pinia no listo */
  }
}

export function notifyError(message, icon = "mdi-alert") {
  try {
    useNotificationAppStore().setActiveNotification("error", icon, message);
  } catch (_) {
    /* pinia no listo */
  }
}

export { getErrorMessage };
