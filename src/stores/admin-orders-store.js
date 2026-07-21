import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useAdminOrdersStore = defineStore("adminOrders", () => {
  let ordenes = ref([]);
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  /**
   * @param {string} date
   */
  const { connect, sendMessage, loading, error } = useWebSocketData({
    wsUrl: process.env.WS_URL,
    apiUrl: `convertidora/orders/date/${formattedDate}`,
    dataRef: ordenes,
    autoConnect: true,
  });

  async function getAllOrders(date = null) {
    try {
      let endpoint = date
        ? `convertidora/orders/date/${date}`
        : `convertidora/orders`;
      const response = await api.get(endpoint);
      if (response.status == 200 || response.status == 201) {
        ordenes.value = response.data;
      }
    } catch (e) {
      console.log(e);
    }
  }

  onMounted(() => {
    //getAllOrders();
  });

  return {
    ordenes,
    loading,
    error,
    getAllOrders,
    connect,
    sendMessage,
  };
});
