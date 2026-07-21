import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import axios from "axios";
import { useNotificationAppStore } from "src/stores/notificationApp-store";
//import { useActiveNotification } from 'src/composables/ActiveNotification';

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

  persist: {
    enabled: false,
    storage: localStorage,
    paths: ["auth", "user", "rol", "token", "id_type", "id_user"],
  },

  actions: {
    async setLogin(data, router) {
      const notification = useNotificationAppStore();
      this.loading = true;
      try {
        const response = await api.post(
          `${process.env.API_URL}convertidora/auth`,
          data
        );

        //notificationOn('success',response.data.mensaje,'mdi-check-circle')
        if (response.status == 200 || response.status == 201) {
          // this.success_login = true;
          // this.mensaje_success = `Usuario Logueado Correctamente`;
          notification.setActiveNotification(
            "success",
            "mdi-check-circle",
            `Usuario Logueado Correctamente`
          );
          this.loading = false;
          sessionStorage.setItem("autenticado", true);
          sessionStorage.setItem("token", response.data.token);
          sessionStorage.setItem("rol", response.data.role);

          this.id_user = response.data.id;
          this.user = response.data.email_user;
          this.rol = response.data.role;
          this.token = response.data.token;
          this.id_type = response.data.role_id;
          this.nameUser = response.data.nombre;
          this.lastName = response.data.apellido;
          router.replace({ name: `${response.data.role}` });
          // setTimeout(() => {
          //   this.success_login = false;
          //   this.mensaje_success = "";
          // }, 3000);
        }
      } catch (e) {
        this.loading = false;
        notification.setActiveNotification(
          "error",
          "mdi-alert",
          e.response?.data.message
        );
        // this.error_login = true;
        // this.mensaje_error = e.response?.data.message;
        // setTimeout(() => {
        //   this.error_login = false;
        //   this.mensaje_error = "";
        // }, 4000);
      }
    },

    setLogout() {
      sessionStorage.removeItem("autenticado");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("rol");
      this.id_user = null;
      this.nameUser = "";
      this.lastName = "";
      this.user = "";
      this.rol = "";
      this.token = "";
      this.id_type = "";
      this.router.push("/");
    },
  },

  getters: {},
});
