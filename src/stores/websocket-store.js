import { defineStore } from "pinia";
import { api } from "src/boot/axios";

export const useWebSocketStore = defineStore("websocket", {
  state: () => ({
    socket: null,
    message: null,
    notifications: [], // 🔹 Almacena las notificaciones recibidas
    pedidos: [],
  }),
  persist: true,
  actions: {
    async getAllPedidos() {
      try {
        const response = await api.get(`convertidora/dispatchOrders`);
        if (response.status == 200 || response.status == 201) {
          this.pedidos = response.data;
        }
      } catch (e) {
        console.log(e);
      }
    },

    connect() {
      urlws = process.env.WS_URL;
      this.socket = new WebSocket(urlws);

      this.socket.onopen = () => {
        console.log("✅ Conectado al servidor WebSocket");
      };

      this.socket.onmessage = (event) => {
        console.log("📩 Mensaje recibido:", event.data);
        this.message = event.data;
        this.getAllPedidos();
      };

      this.socket.onerror = (error) => {
        console.error("❌ Error en WebSocket:", error);
      };

      this.socket.onclose = () => {
        console.warn("⚠️ WebSocket desconectado. Reintentando en 5s...");
        setTimeout(() => this.connect(), 5000);
      };
    },

    sendMessage(data) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify(data));
        console.log("📤 Mensaje enviado:", data);
      } else {
        console.warn(
          "⚠️ No se pudo enviar el mensaje, WebSocket no conectado."
        );
      }
    },
  },
});
