import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useOrdersStore = defineStore("orders", () => {
  const pedidos = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/orders/warehouse",
    dataRef: pedidos,
    autoConnect: false,
  });

  async function getAllOrders() {
    const data = await apiGet("convertidora/orders/warehouse");
    if (data != null) pedidos.value = data;
  }

  return {
    pedidos,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
