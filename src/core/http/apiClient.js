/**
 * Cliente HTTP Axios (instancia + interceptors).
 * boot/axios.js solo registra la instancia en Quasar.
 */
import axios from "axios";
import { getToken, clearAuthSession } from "src/core/auth/authSession";
import { wsManager } from "src/core/websocket/websocketManager";

const api = axios.create({
  baseURL:
    process.env.API_URL || "http://localhost/gearManager-api/public/api/",
  timeout: 10000,
});

let isHandlingUnauthorized = false;

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined" &&
      !isHandlingUnauthorized
    ) {
      const requestUrl = error.config?.url || "";
      const isAuthRequest = requestUrl.includes("convertidora/auth");

      if (!isAuthRequest) {
        isHandlingUnauthorized = true;
        wsManager.disconnect();
        clearAuthSession();
        const onLoginPage =
          window.location.pathname === "/" ||
          window.location.pathname === "";
        if (!onLoginPage) {
          window.location.href = "/";
        } else {
          isHandlingUnauthorized = false;
        }
      }
    }
    return Promise.reject(error);
  }
);

export { api, axios };
