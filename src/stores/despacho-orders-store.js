import { defineStore } from "pinia";
import { ref, watch } from "vue";
import { useWebSocketData } from "src/core/websocket/useWebSocketData";
import { apiGet } from "src/core/http/apiRequest";

export const useDespachoOrdersStore = defineStore("despachoOrders", () => {
  const pedidos = ref([]);
  const id_registro = ref(null);
  const address = ref("");
  const client = ref("");
  const truck = ref("");
  const loading_dock = ref("");
  const detalle_pedido = ref([]);
  const editing = ref(null);
  const is_horizon = ref(null);

  const { connect, sendMessage, loading, error } = useWebSocketData({
    apiUrl: "convertidora/dispatchOrders",
    dataRef: pedidos,
    autoConnect: false,
  });

  watch(
    pedidos,
    async (newPedidos, oldPedidos) => {
      if (id_registro.value !== null && newPedidos !== oldPedidos) {
        await getDetailPedido(id_registro.value);
      }
    },
    { deep: true }
  );

  async function getAllOrders() {
    const data = await apiGet("convertidora/dispatchOrders");
    if (data != null) pedidos.value = data;
  }

  const getDetailPedido = async (id) => {
    const data = await apiGet(`convertidora/dispatchOrders/${id}`);
    if (data == null) return;
    editing.value = data.editing;
    is_horizon.value = data.is_horizon;
    detalle_pedido.value = data.details.map((i, index) => {
      i.indice = index;
      i.fullname = `${i.code}-${i.product_name}`;
      return i;
    });
  };

  const resetData = () => {
    address.value = "";
    client.value = "";
    truck.value = "";
    loading_dock.value = "";
    id_registro.value = null;
    detalle_pedido.value = [];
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
});
