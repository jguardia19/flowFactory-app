import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useCargoCartStore = defineStore("cargoCart", () => {
  let carritos = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    wsUrl: process.env.WS_URL,
    apiUrl: "convertidora/carts",
    dataRef: carritos,
    autoConnect: true,
  });

  async function getAllCarts() {
    try {
      const response = await api.get(`convertidora/carts`);
      if (response.status == 200 || response.status == 201) {
        carritos.value = response.data;
      }
    } catch (e) {
      console.log(e);
    }
  }

  onMounted(() => {
    getAllCarts();
  });

  return {
    carritos,
    loading,
    error,
    getAllCarts,
    connect,
    sendMessage,
  };
});
