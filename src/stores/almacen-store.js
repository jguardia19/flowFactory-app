import { defineStore } from "pinia";
import { ref, onMounted } from "vue";
import { api } from "src/boot/axios";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useAlmacenStore = defineStore(
  "almacenStore",
  () => {
    let andenes = ref([]);

    const { connect, sendMessage, loading, error } = useWebSocketData({
      wsUrl: process.env.WS_URL,
      apiUrl: "convertidora/loadingdocks/status",
      dataRef: andenes,
      autoConnect: true,
    });

    async function getAllAndenes() {
      try {
        const response = await api.get(`convertidora/loadingdocks/status`);
        if (response.status == 200 || response.status == 201) {
          andenes.value = response.data;
        }
      } catch (e) {
        console.log(e);
      }
    }

    onMounted(() => {
      getAllAndenes();
    });

    return {
      andenes,
      loading,
      error,
      getAllAndenes,
      connect,
      sendMessage,
    };
  },
  {
    persist: true,
  }
);
