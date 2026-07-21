/**
 * Conexión WebSocket única para toda la app.
 */
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";

const MAX_RECONNECT_ATTEMPTS = 20;
const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 30000;

function getWsUrl() {
  return process.env.WS_URL || "";
}

class WebSocketManager {
  constructor() {
    this.socket = null;
    this.listeners = new Set();
    this.reconnectAttempts = 0;
    this.reconnectTimer = null;
    this.intentionalClose = false;
    this._isConnecting = false;
  }

  get isConnected() {
    return this.socket?.readyState === WebSocket.OPEN;
  }

  /**
   * @param {(payload: unknown) => void} callback
   * @returns {() => void} unsubscribe
   */
  subscribe(callback) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  connect() {
    if (typeof window === "undefined") return;

    const url = getWsUrl();
    if (!url) {
      console.warn("[WS] WS_URL no configurada");
      return;
    }

    if (
      this.socket &&
      (this.socket.readyState === WebSocket.OPEN ||
        this.socket.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }

    if (this._isConnecting) return;

    this.intentionalClose = false;
    this._isConnecting = true;

    try {
      this.socket = new WebSocket(url);
    } catch (e) {
      this._isConnecting = false;
      console.error("[WS] No se pudo crear el socket:", e);
      this._scheduleReconnect();
      return;
    }

    this.socket.onopen = () => {
      this._isConnecting = false;
      this.reconnectAttempts = 0;
    };

    this.socket.onmessage = (event) => {
      this._handleMessage(event.data);
    };

    this.socket.onerror = () => {
      this._isConnecting = false;
    };

    this.socket.onclose = () => {
      this._isConnecting = false;
      this.socket = null;

      if (!this.intentionalClose) {
        this._scheduleReconnect();
      }
    };
  }

  disconnect() {
    this.intentionalClose = true;
    this._isConnecting = false;
    this.reconnectAttempts = 0;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onerror = null;
      this.socket.onclose = null;
      try {
        this.socket.close();
      } catch (_) {
        /* ignore */
      }
      this.socket = null;
    }

    this.listeners.clear();
  }

  send(data) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(typeof data === "string" ? data : JSON.stringify(data));
      return true;
    }
    console.warn("[WS] No conectado; mensaje no enviado");
    return false;
  }

  _scheduleReconnect() {
    if (this.intentionalClose) return;
    if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      console.warn("[WS] Máximo de reintentos alcanzado");
      return;
    }

    const delay = Math.min(
      MAX_DELAY_MS,
      BASE_DELAY_MS * 2 ** this.reconnectAttempts
    );
    this.reconnectAttempts += 1;

    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, delay);
  }

  _handleMessage(raw) {
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch (_) {
      console.warn("[WS] Mensaje no JSON:", raw);
      return;
    }

    this._notifyApp(payload);

    this.listeners.forEach((listener) => {
      try {
        listener(payload);
      } catch (e) {
        console.error("[WS] Error en listener:", e);
      }
    });
  }

  _notifyApp(payload) {
    const data = payload?.data;
    if (!data || data.type === "connection") return;

    try {
      const notification = useNotificationAppStore();
      notification.setActiveNotificationWebsocket(data);
    } catch (_) {
      // Pinia aún no listo
    }
  }
}

export const wsManager = new WebSocketManager();
