import { defineStore } from "pinia";
import { api } from "src/boot/axios";

export const useAlmacenWebSocketStore = defineStore("websocket", {
  state: () => ({
    socket: null,
    message: null,
    andenes: [],
  }),
  persist: true,
  actions: {
    connect() {
      urlws = process.env.WS_URL;

      this.socket = new WebSocket(urlws);

      this.socket.onopen = () => {
        console.log("✅ Conectado al servidor WebSocket almacen");
      };

      this.socket.onmessage = (event) => {
        console.log("📩 Mensaje recibido en almacen:", event.data);
        this.message = event.data;
        this.getAllAndenes();
      };

      this.socket.onerror = (error) => {
        console.error("❌ Error en WebSocket almacen:", error);
      };

      this.socket.onclose = () => {
        console.warn(
          "⚠️ WebSocket desconectado almacen. Reintentando en 5s..."
        );
        setTimeout(() => this.connect(), 5000);
      };
    },

    sendMessage(data) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify(data));
        console.log("📤 Mensaje enviado almacen:", data);
      } else {
        console.warn(
          "⚠️ No se pudo enviar el mensaje, WebSocket no conectado."
        );
      }
    },
    async getAllAndenes() {
      try {
        const response = await api.get(`convertidora/loadingdocks/status`);
        if (response.status == 200 || response.status == 201) {
          this.andenes = response.data;
        }
      } catch (e) {
        console.log(e);
      }
    },
  },
});
