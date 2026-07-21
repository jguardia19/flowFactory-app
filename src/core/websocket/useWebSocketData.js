import { ref } from "vue";
import { api } from "src/core/http/apiClient";
import { wsManager } from "src/core/websocket/websocketManager";
import { isAuthenticated } from "src/core/auth/authSession";

/**
 * Suscribe un dataRef al WebSocket compartido y refresca desde apiUrl
 * cuando llega un mensaje.
 *
 * @param {object} options
 * @param {string | (() => string)} options.apiUrl
 * @param {import('vue').Ref} options.dataRef
 * @param {boolean} [options.autoConnect=false]
 */
export function useWebSocketData({
  apiUrl,
  dataRef,
  autoConnect = false,
}) {
  const loading = ref(false);
  const error = ref(null);
  let unsubscribe = null;

  const resolveApiUrl = () =>
    typeof apiUrl === "function" ? apiUrl() : apiUrl;

  const fetchData = async () => {
    const url = resolveApiUrl();
    if (!url) return;

    loading.value = true;
    error.value = null;
    try {
      const response = await api.get(url);
      if (response.status == 200 || response.status == 201) {
        dataRef.value = response.data;
      } else {
        throw new Error(`Estatus: ${response.status}`);
      }
    } catch (e) {
      console.error("[WS] Error al obtener datos:", e);
      error.value = e;
    } finally {
      loading.value = false;
    }
  };

  const onSocketMessage = async () => {
    await fetchData();
  };

  const connect = () => {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
    unsubscribe = wsManager.subscribe(onSocketMessage);
    wsManager.connect();
  };

  const disconnect = () => {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
  };

  const sendMessage = (data) => wsManager.send(data);

  if (autoConnect && isAuthenticated()) {
    connect();
  }

  return {
    connect,
    disconnect,
    sendMessage,
    fetchData,
    loading,
    error,
  };
}
