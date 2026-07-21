import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useProductsStore = defineStore("productsStore", () => {
  const productos = ref([]);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/products",
    dataRef: productos,
    autoConnect: false,
  });

  async function getAllProducts() {
    const data = await apiGet("convertidora/products");
    if (data != null) productos.value = data;
  }

  const totalProducts = computed(() => productos.value.length);

  return {
    productos,
    loading,
    error,
    totalProducts,
    getAllProducts,
    connect,
    sendMessage,
  };
});
