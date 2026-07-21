import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useOrdersStore = defineStore("orders", () => {
  let pedidos = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    wsUrl: process.env.WS_URL,
    apiUrl: "convertidora/orders/warehouse",
    dataRef: pedidos,
    autoConnect: true,
  });

  async function getAllOrders() {
    try {
      const response = await api.get(`convertidora/orders/warehouse`);
      if (response.status == 200 || response.status == 201) {
        pedidos.value = response.data;
      }
    } catch (e) {
      console.log(e);
    }
  }

  onMounted(() => {
    getAllOrders();
  });

  return {
    pedidos,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
