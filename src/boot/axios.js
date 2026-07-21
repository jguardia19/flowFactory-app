import { boot } from "quasar/wrappers";
import axios from "axios";

// Crear instancia de axios
const api = axios.create({
  baseURL:
    process.env.API_URL || "http://localhost/gearManager-api/public/api/",
  timeout: 10000,
});

// Interceptores
api.interceptors.request.use(
  (config) => {
    // Verificar si estamos en el cliente
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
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
    if (error.response?.status === 401) {
      // Manejar logout solo en el cliente
      if (typeof window !== "undefined") {
        // localStorage.removeItem("auth_token");
        // window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default boot(({ app, ssrContext }) => {
  // Para SSR, usar ssrContext si está disponible
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});

export { api };
