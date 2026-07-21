import { defineStore } from "pinia";
import { api } from "src/core/http/apiClient";
import { useNotificationAppStore } from "src/shared/stores/notificationApp-store";
import {
  setAuthSession,
  clearAuthSession,
  getAuthUser,
  isAuthenticated,
  getHomeRouteForRol,
} from "src/core/auth/authSession";
import { wsManager } from "src/core/websocket/websocketManager";

export const useLoginStore = defineStore("login", {
  state: () => ({
    auth: false,
    user: "",
    lastName: "",
    nameUser: "",
    rol: "",
    token: "",
    expire_token: "",
    id_type: "",
    id_user: "",
    loading: false,
    error_login: false,
    success_login: false,
    mensaje_error: "",
    mensaje_success: "",
  }),

  actions: {
    /** Restaura el estado Pinia desde sessionStorage (p. ej. tras F5). */
    hydrateFromSession() {
      if (!isAuthenticated()) return false;

      const session = getAuthUser();
      this.auth = true;
      this.token = session.token;
      this.rol = session.rol;
      this.id_type = session.id_type;
      this.id_user = session.id_user;
      this.user = session.user;
      this.nameUser = session.nameUser;
      this.lastName = session.lastName;
      return true;
    },

    clearUserState() {
      this.auth = false;
      this.id_user = null;
      this.nameUser = "";
      this.lastName = "";
      this.user = "";
      this.rol = "";
      this.token = "";
      this.id_type = "";
    },

    async setLogin(data, router) {
      const notification = useNotificationAppStore();
      this.loading = true;
      try {
        const response = await api.post("convertidora/auth", data);

        if (response.status == 200 || response.status == 201) {
          notification.setActiveNotification(
            "success",
            "mdi-check-circle",
            `Usuario Logueado Correctamente`
          );
          this.loading = false;

          const { token, role, role_id, id, email_user, nombre, apellido } =
            response.data;

          setAuthSession({
            token,
            rol: role,
            id_type: role_id,
            id_user: id,
            user: email_user,
            nameUser: nombre,
            lastName: apellido,
          });

          this.auth = true;
          this.id_user = id;
          this.user = email_user;
          this.rol = role;
          this.token = token;
          this.id_type = role_id;
          this.nameUser = nombre;
          this.lastName = apellido;

          wsManager.connect();
          router.replace(getHomeRouteForRol(role));
        }
      } catch (e) {
        this.loading = false;
        notification.setActiveNotification(
          "error",
          "mdi-alert",
          e.response?.data.message
        );
      }
    },

    setLogout(router) {
      wsManager.disconnect();
      clearAuthSession();
      this.clearUserState();

      if (router?.push) {
        router.push({ name: "login" });
      } else if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    },
  },

  getters: {},
});
