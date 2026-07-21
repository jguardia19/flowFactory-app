<template>
  <q-page class="login-page">
    <!-- Sección de fondo (35%) -->
    <div class="background-section">
      <div class="logo-container">
        <img alt="Continental Logo" src="../../public/logo_flowfactory_white.svg" class="logo-image" />
      </div>
    </div>

    <!-- Sección de login (65%) -->
    <div class="login-section" :class="{ 'login-section--dark': isDark }">
      <div class="card-form-login" :class="{ 'card-form-login--dark': isDark }">
        <div class="row">
          <div class="col-12 text-center">
            <img alt="Continental Logo" src="../../public/logo_flowfactory_white.svg"
              style="width: 280px; height: 180px" v-if="isDark" />
            <img alt="Continental Logo" src="../../public/logo_flowfactory.svg" style="width: 280px; height: 180px"
              v-else />
            <div class="msj_error" v-if="login.error_login">
              <p>
                <q-icon name="mdi-alert" size="25px" class="q-mr-sm"></q-icon>{{ login.mensaje_error }}
              </p>
            </div>
            <div class="msj_success" v-if="login.success_login">
              <p>
                <q-icon name="mdi-account-check" size="25px" class="q-mr-sm"></q-icon>{{ login.mensaje_success }}
              </p>
            </div>
            <q-input class="q-mt-lg" type="email" outlined label="Usuario" v-model="modelUser.email"
              @keypress.enter="dataSubmit()">
              <template v-slot:append>
                <q-icon name="mdi-account" color="primary" />
              </template>
            </q-input>
            <q-input class="q-mt-lg" label="Contraseña" v-model="modelUser.password" outlined
              :type="isPwd ? 'password' : 'text'" hint="Previsualiza tu contraseña" @keypress.enter="dataSubmit()">
              <template v-slot:append>
                <q-icon :name="isPwd ? 'visibility_off' : 'visibility'" class="cursor-pointer" color="primary"
                  @click="isPwd = !isPwd" />
              </template>
            </q-input>
          </div>
          <div class="col-12 q-mt-md flex justify-evenly">
            <q-btn class="btn-login" color="secondary" style="width: 100%" @click="dataSubmit()" :disable="loading">
              <template v-if="login.loading">
                <span>Por favor espere</span>
                <q-spinner-puff color="white" />
              </template>
              <template v-else>
                <span>INICIAR SESIÓN</span>
                <q-icon name="mdi-login"></q-icon>
              </template>
            </q-btn>
          </div>
        </div>
      </div>
      <btn-install-pwa></btn-install-pwa>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { useQuasar } from "quasar";
import { useRouter } from "vue-router";

//import components
import BtnInstallPwa from "src/shared/ui/BtnInstallPwa.vue";
//import stores
import { useLoginStore } from "src/core/auth/login-store";
import { useDarkModeStore } from "src/shared/stores/dark-mode-store";

const router = useRouter();

const login = useLoginStore();
const darkModeStore = useDarkModeStore();
const $q = useQuasar();

// Referencia al estado del modo oscuro
const isDark = computed(() => darkModeStore.isDarkMode);

let modelUser = reactive({
  email: "",
  password: "",
});

const isPwd = ref(true);

function dataSubmit() {
  login.setLogin(modelUser, router);
}
</script>

<style lang="scss">
.login-page {
  display: flex;
  flex-direction: row;
  height: 100vh;
  width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  transition: all 0.3s ease;

  .background-section {
    width: 35%;
    height: 100%;
    background-image: url("../../public/background-login.png");
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;

    .logo-container {
      position: relative;
      z-index: 2;
      text-align: center;

      .logo-image {
        width: 380px;
        opacity: 0.5;
        height: auto;
        filter: brightness(0) invert(1); // Hace el logo blanco

        @media (max-width: 768px) {
          display: none;
        }
      }
    }

    // Efecto de círculos en el fondo
    &::before {
      content: "";
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.1);
      top: 20%;
      left: -100px;
    }

    &::after {
      content: "";
      position: absolute;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.1);
      bottom: -200px;
      right: -100px;
    }
  }

  .login-section {
    width: 65%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    transition: background-color 0.3s ease;

    &--dark {
      background-color: #121212;
    }

    .card-form-login {
      width: 400px;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      background-color: #ffffff;
      transition: all 0.3s ease;

      &--dark {
        background-color: #1e1e1e;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      @media (max-width: 768px) {
        width: 90%;
      }
    }

    .msj_error {
      background-color: rgba(255, 0, 0, 0.1);
      color: #ff0000;
      padding: 10px;
      border-radius: 5px;
      margin-top: 20px;

      p {
        margin: 0;
        display: flex;
        align-items: center;
      }
    }

    .msj_success {
      background-color: rgba(0, 128, 0, 0.1);
      color: #008000;
      padding: 10px;
      border-radius: 5px;
      margin-top: 20px;

      p {
        margin: 0;
        display: flex;
        align-items: center;
      }
    }

    .btn-login {
      margin-top: 20px;
      height: 50px;
      border-radius: 25px;
      font-weight: bold;
      letter-spacing: 1px;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;

    .background-section {
      width: 100%;
      height: 30%;
    }

    .login-section {
      width: 100%;
      height: 70%;
    }
  }
}

// Estilos específicos para modo oscuro
body.body--dark {
  .login-page {
    .background-section {

      // Oscurecer ligeramente la imagen de fondo
      &::before,
      &::after {
        background-color: rgba(255, 255, 255, 0.05);
      }
    }

    .login-section {
      background-color: #0d1b2a;

      .card-form-login {
        background-color: #0d1b2a;
        box-shadow: inset 0 4px 20px rgb(30 125 213 / 82%);
      }
    }

    // Ajustes para los inputs en modo oscuro
    .q-field--outlined .q-field__control {
      background-color: rgba(255, 255, 255, 0.05);
    }

    .q-field__label {
      color: rgba(255, 255, 255, 0.7);
    }

    .q-field__native,
    .q-field__prefix,
    .q-field__suffix,
    .q-field__input {
      color: #e0e0e0;
    }

    .q-field__bottom {
      color: rgba(255, 255, 255, 0.5);
    }
  }
}
</style>
