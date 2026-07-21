import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useOrdersProcesadasStore = defineStore("ordersProcesadas", () => {
  let orders = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    wsUrl: process.env.WS_URL,
    apiUrl: "convertidora/orders/status/3",
    dataRef: orders,
    autoConnect: true,
  });

  async function getAllOrders() {
    try {
      const response = await api.get(`convertidora/orders/status/3`);
      if (response.status == 200 || response.status == 201) {
        orders.value = response.data;
      }
    } catch (e) {
      console.log(e);
    }
  }

  onMounted(() => {
    getAllOrders();
  });

  return {
    orders,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
