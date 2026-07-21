import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useCargoCartStore = defineStore("cargoCart", () => {
  const carritos = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/carts",
    dataRef: carritos,
    autoConnect: false,
  });

  async function getAllCarts() {
    const data = await apiGet("convertidora/carts");
    if (data != null) carritos.value = data;
  }

  return {
    carritos,
    loading,
    error,
    getAllCarts,
    connect,
    sendMessage,
  };
});
