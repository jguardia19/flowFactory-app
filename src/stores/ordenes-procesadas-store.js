import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useOrdersProcesadasStore = defineStore("ordersProcesadas", () => {
  const orders = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/orders/status/3",
    dataRef: orders,
    autoConnect: false,
  });

  async function getAllOrders() {
    const data = await apiGet("convertidora/orders/status/3");
    if (data != null) orders.value = data;
  }

  return {
    orders,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
