import { ref, onMounted, onUnmounted } from "vue";
import { api } from "src/boot/axios";
import { useNotificationAppStore } from "src/stores/notificationApp-store";

export function useWebSocketData({
  wsUrl,
  apiUrl,
  dataRef,
  autoConnect = true,
}) {
  const socket = ref(null);
  const isConnected = ref(false);
  const message = ref(null);
  const data = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const connect = () => {
    if (socket.value) return;

    socket.value = new WebSocket(wsUrl);

    socket.value.onopen = () => {
      console.log(`✅ Conectado a ${wsUrl}`);
      isConnected.value = true;
    };

    socket.value.onmessage = async (event) => {
      //console.log("📩 Mensaje recibido:", event.data);
      const notification = useNotificationAppStore();
      let mensajeSocket = JSON.parse(event.data);
      if (mensajeSocket.data.type !== "connection") {
        notification.setActiveNotificationWebsocket(mensajeSocket.data);
      }
      //message.value = event.data;
      await fetchData();
    };

    socket.value.onerror = (error) => {
      console.error(`❌ Error en WebSocket: ${error}`);
      error.value = error;
    };

    socket.value.onclose = () => {
      console.warn(`⚠️ WebSocket desconectado. Reintentando en 5s...`);
      isConnected.value = false;
      socket.value = null;
      setTimeout(connect, 5000);
    };
  };

  const fetchData = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get(apiUrl);
      if (response.status == 200 || response.status == 201) {
        dataRef.value = response.data;
      } else {
        throw new Error(`Estatus: ${response.status}`);
      }
    } catch (e) {
      console.error("❌ Error al obtener datos:", err);
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  const sendMessage = (data) => {
    if (socket.value && socket.value.readyState === WebSocket.OPEN) {
      socket.value.send(JSON.stringify(data));
      console.log("📤 Mensaje enviado:", data);
    } else {
      console.warn("⚠️ No se pudo enviar el mensaje, WebSocket no conectado.");
    }
  };

  onUnmounted(() => {
    if (socket.value) socket.value.close();
  });

  if (autoConnect) {
    onMounted(() => {
      connect();
    });
  }

  return {
    connect,
    message,
    data,
    error,
    loading,
    sendMessage,
  };
}
