import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";
import { useLoginStore } from "./login-store";

export const useOrdersSellerStore = defineStore("ordersSeller", () => {
  let pedidos = ref([]);

  // Obtener el store de login para acceder al id del usuario
  const loginStore = useLoginStore();

  const { connect, sendMessage, loading, error } = useWebSocketData({
    wsUrl: process.env.WS_URL,
    apiUrl: `convertidora/orders/seller/${loginStore.id_user}`,
    dataRef: pedidos,
    autoConnect: true,
  });

  async function getAllOrders() {
    try {
      const response = await api.get(
        `convertidora/orders/seller/${loginStore.id_user}`
      );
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
