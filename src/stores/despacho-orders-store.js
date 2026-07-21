import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { ref, onMounted, watch } from "vue";
import { useWebSocketData } from "src/composables/useWebSocketData";

export const useDespachoOrdersStore = defineStore(
  "despachoOrders",
  () => {
    let pedidos = ref([]);
    const id_registro = ref(null);
    const address = ref("");
    const client = ref("");
    const truck = ref("");
    const loading_dock = ref("");
    const detalle_pedido = ref([]);
    const editing = ref(null);
    const is_horizon = ref(null);

    const { connect, sendMessage, loading, error } = useWebSocketData({
      wsUrl: process.env.WS_URL,
      apiUrl: "convertidora/dispatchOrders",
      dataRef: pedidos,
      autoConnect: false, // Cambiar a false para control manual
    });

    // Observar cambios en pedidos para actualizar detalle si es necesario
    watch(
      pedidos,
      async (newPedidos, oldPedidos) => {
        // Solo ejecutar si hay un id_registro activo y los datos cambiaron
        if (id_registro.value !== null && newPedidos !== oldPedidos) {
          await getDetailPedido(id_registro.value);
        }
      },
      { deep: true }
    );

    async function getAllOrders() {
      try {
        const response = await api.get(`convertidora/dispatchOrders`);
        if (response.status == 200 || response.status == 201) {
          pedidos.value = response.data;
        }
      } catch (e) {
        console.log(e);
      }
    }

    const getDetailPedido = async (id) => {
      try {
        const response = await api.get(`convertidora/dispatchOrders/${id}`);
        if (response.status == 200 || response.status == 201) {
          editing.value = response.data.editing;
          is_horizon.value = response.data.is_horizon;
          detalle_pedido.value = response.data.details.map((i, index) => {
            i.indice = index;
            i.fullname = `${i.code}-${i.product_name}`;
            return i;
          });
        }
      } catch (e) {
        console.log(e);
      }
    };

    const resetData = () => {
      address.value = "";
      client.value = "";
      truck.value = "";
      loading_dock.value = "";
      id_registro.value = null;
      detalle_pedido.value = []; // Limpiar también el detalle del pedido
    };

    const setDataDespacho = (data) => {
      address.value = data.address;
      client.value = data.nameClient;
      truck.value = data.truck;
      id_registro.value = data.idRegister;
      loading_dock.value = data.name;
    };

    return {
      pedidos,
      address,
      client,
      truck,
      loading_dock,
      loading,
      error,
      getAllOrders,
      setDataDespacho,
      connect,
      sendMessage,
      detalle_pedido,
      getDetailPedido,
      resetData,
      id_registro,
      editing,
      is_horizon,
    };
  },
  {
    persist: true,
  }
);
