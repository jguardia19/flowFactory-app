import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useAdminOrdersStore = defineStore("adminOrders", () => {
  const ordenes = ref([]);
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: `convertidora/orders/date/${formattedDate}`,
    dataRef: ordenes,
    autoConnect: false,
  });

  async function getAllOrders(date = null) {
    const endpoint = date
      ? `convertidora/orders/date/${date}`
      : `convertidora/orders`;
    const data = await apiGet(endpoint);
    if (data != null) ordenes.value = data;
  }

  return {
    ordenes,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
