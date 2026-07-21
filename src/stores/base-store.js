// Store base reutilizable
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { api } from "src/boot/axios";
import { useWebSocketData } from "src/composables/useWebSocketData";

export function createBaseStore(storeName, config) {
  return defineStore(
    storeName,
    () => {
      const data = ref([]);
      const loading = ref(false);
      const error = ref(null);

      const {
        connect,
        sendMessage,
        loading: wsLoading,
        error: wsError,
      } = useWebSocketData({
        wsUrl: process.env.WS_URL,
        apiUrl: config.apiUrl,
        dataRef: data,
        autoConnect: config.autoConnect ?? true,
      });

      const fetchData = async (params = {}) => {
        loading.value = true;
        error.value = null;
        try {
          const response = await api.get(config.apiUrl, { params });
          if (response.status === 200 || response.status === 201) {
            data.value = response.data;
          }
        } catch (e) {
          error.value = e.response?.data?.message || "Error al cargar datos";
          console.error(`Error in ${storeName}:`, e);
        } finally {
          loading.value = false;
        }
      };

      return {
        data,
        loading: computed(() => loading.value || wsLoading.value),
        error: computed(() => error.value || wsError.value),
        fetchData,
        connect,
        sendMessage,
      };
    },
    {
      persist: config.persist ?? true,
    }
  );
}
