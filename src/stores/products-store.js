import { defineStore } from "pinia";
import { ref, onMounted, computed } from "vue";
import { api } from "src/boot/axios";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useProductsStore = defineStore(
  "productsStore",
  () => {
    let productos = ref([]);

    const { connect, sendMessage, loading, error } = useWebSocketData({
      wsUrl: process.env.WS_URL,
      apiUrl: "convertidora/products",
      dataRef: productos,
      autoConnect: true,
    });

    async function getAllProducts() {
      try {
        const response = await api.get(`convertidora/products`);
        if (response.status == 200 || response.status == 201) {
          productos.value = response.data;
        }
      } catch (e) {
        console.log(e);
      }
    }

    const totalProducts = computed(() => {
      return productos.value.length;
    });

    onMounted(() => {
      getAllProducts();
    });

    return {
      productos,
      loading,
      error,
      totalProducts,
      getAllProducts,
      connect,
      sendMessage,
    };
  },
  {
    persist: true,
  }
);
