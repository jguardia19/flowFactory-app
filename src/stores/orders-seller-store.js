import { defineStore } from "pinia";
import { ref } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { useLoginStore } from "src/core/auth/login-store";
import { apiGet } from "src/core/http/apiRequest";

export const useOrdersSellerStore = defineStore("ordersSeller", () => {
  const pedidos = ref([]);
  const loginStore = useLoginStore();

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: () => `convertidora/orders/seller/${loginStore.id_user}`,
    dataRef: pedidos,
    autoConnect: false,
  });

  async function getAllOrders() {
    const data = await apiGet(
      `convertidora/orders/seller/${loginStore.id_user}`
    );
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
