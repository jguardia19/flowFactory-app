import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useAlmacenStore = defineStore("almacenStore", () => {
  const andenes = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/loadingdocks/status",
    dataRef: andenes,
    autoConnect: false,
  });

  async function getAllAndenes() {
    const data = await apiGet("convertidora/loadingdocks/status");
    if (data != null) andenes.value = data;
  }

  return {
    andenes,
    loading,
    error,
    getAllAndenes,
    connect,
    sendMessage,
  };
});
